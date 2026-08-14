
import { createRequire } from 'module';
const require = createRequire(import.meta.url);


// src/app.ts
import express from "express";

// src/config/index.ts
import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.join(process.cwd(), ".env")
});
var config = {
  connecting_string: process.env.CONNECTIONSTRING,
  ports: process.env.PORT,
  secret: process.env.JWT_SECRET,
  refreshtokenscret: process.env.JWT_REFRESHSECRET
};
var config_default = config;

// src/db/index.ts
import { Pool } from "pg";
var pool = new Pool({
  connectionString: config_default.connecting_string
});
var initDB = async () => {
  try {
    await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            
            id SERIAL PRIMARY KEY,
            name VARCHAR(20),
            email VARCHAR(20) UNIQUE NOT NULL,
            password TEXT NOT NULL,
            is_active BOOLEAN DEFAULT true,
            age INT,
            role VARCHAR(10) DEFAULT 'user',

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()

            )`);
    await pool.query(`
            CREATE TABLE  IF NOT EXISTS profiles(
            id SERIAL PRIMARY KEY,
            user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
            bio TEXT,
            address TEXT,
            phone VARCHAR(15),
            gender VARCHAR(10),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )
            `);
    console.log("database is connected successfully");
  } catch (error) {
    console.log(error);
  }
};

// src/modules/user/user.route.ts
import { Router } from "express";

// src/modules/user/user.service.ts
import bcrypt from "bcrypt";
var createUserIntoDB = async (payload) => {
  const { name, email, password, age, role } = payload;
  const hashPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(`
            INSERT INTO users( name,email,password,age,role) VALUES($1,$2,$3,$4,COALESCE($5,'user'))
            RETURNING *
            `, [name, email, hashPassword, age, role]);
  delete result.rows[0].password;
  return result;
};
var getUserFromDB = async () => {
  const result = await pool.query(`
            SELECT *FROM users`);
  return result;
};
var getUserByIdFromDB = async (id) => {
  const result = await pool.query(`
            SELECT *FROM users WHERE id=$1`, [id]);
  return result;
};
var putUserDB = async (payload, id) => {
  const { name, password, age, is_active } = payload;
  const result = await pool.query(`
        UPDATE users 
        SET 
        name=COALESCE($1,name) ,
        password=COALESCE($2,password),
        age=COALESCE($3,age),
        is_active=COALESCE($4,is_active)
        WHERE id=$5 RETURNING*
        `, [name, password, age, is_active, id]);
  return result;
};
var deleteUserDB = async (id) => {
  const result = await pool.query(`
            DELETE FROM users WHERE id=$1
             `, [id]);
  return result;
};
var userService = {
  createUserIntoDB,
  getUserFromDB,
  getUserByIdFromDB,
  putUserDB,
  deleteUserDB
};

// src/utility/sendResponse.ts
var sendResponse = (res, data) => {
  res.status(data.statusCode).json({
    success: data.success,
    messagae: data.message,
    data: data.data,
    error: data.error
  });
};
var sendResponse_default = sendResponse;

// src/modules/user/user.controller.ts
var createUser = async (req, res) => {
  try {
    const result = await userService.createUserIntoDB(req.body);
    res.status(201).json({
      message: "new data is inserted",
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      error
    });
  }
};
var getUser = async (req, res) => {
  console.log("this is new thing: ", req.user);
  try {
    const result = await userService.getUserFromDB();
    sendResponse_default(res, {
      statusCode: 200,
      success: true,
      message: "Users retrived successfully",
      data: result.rows
    });
  } catch (error) {
    sendResponse_default(res, {
      statusCode: 500,
      success: false,
      message: error.message,
      error
    });
  }
};
var getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await userService.getUserByIdFromDB(id);
    if (result.rows.length === 0) {
      sendResponse_default(res, {
        statusCode: 200,
        success: false,
        message: "data id is not exist",
        data: {}
      });
    }
    sendResponse_default(res, {
      statusCode: 200,
      success: true,
      message: "Users retrived successfully",
      data: result.rows
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
      error
    });
  }
};
var putUser = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await userService.putUserDB(req.body, id);
    if (result.rows.length === 0) {
      res.status(500).json({
        success: false,
        message: "data id is not exist",
        data: {}
      });
    }
    res.status(200).json({
      success: true,
      message: "Users data is updated suceesfully",
      data: result.rows[0]
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
      error
    });
  }
};
var deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await userService.deleteUserDB(id);
    if (result.rowCount === 0) {
      res.status(500).json({
        success: false,
        message: "data id is not exist",
        data: {}
      });
    }
    res.status(200).json({
      success: true,
      message: "Users data is deleted suceesfully",
      data: {}
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
      error
    });
  }
};
var userController = {
  createUser,
  getUser,
  getUserById,
  putUser,
  deleteUser
};

// src/middleware/auth.ts
import jwt from "jsonwebtoken";
var auth = (...roles) => {
  return async (req, res, next) => {
    try {
      const token = req.headers.authorization;
      if (!token) {
        res.status(401).json({
          success: false,
          message: "Unauthorized access!"
        });
      }
      const decoded = jwt.verify(
        token,
        config_default.secret
      );
      const userData = await pool.query(`
            SELECT * FROM users WHERE email=$1`, [decoded.email]);
      const user = userData.rows[0];
      if (userData.rows.length === 0) {
        res.status(404).json({
          success: false,
          message: "User not found!"
        });
      }
      if (!user.is_active) {
        res.status(403).json({
          success: false,
          message: "User not active!"
        });
      }
      console.log(user);
      if (roles.length && !roles.includes(user.role)) {
        res.status(403).json({ message: "Access denied: Admin role required." });
      }
      req.user = decoded;
      next();
    } catch (error) {
      next(error);
    }
  };
};
var auth_default = auth;

// src/types/index.ts
var USER_ROLE = {
  admin: "admin",
  agent: "agent"
};

// src/modules/user/user.route.ts
var router = Router();
router.post("/", userController.createUser);
router.get("/", auth_default(USER_ROLE.admin), userController.getUser);
router.get("/:id", userController.getUserById);
router.put("/:id", userController.putUser);
router.delete("/:id", userController.deleteUser);
var userRouter = router;

// src/modules/proflie/profile.route.ts
import { Router as Router2 } from "express";

// src/modules/proflie/profile.service.ts
var createprofileDB = async (payload) => {
  const { user_id, bio, address, phone, gender } = payload;
  const user = await pool.query(`
        
        SELECT * FROM users WHERE id=$1
        `, [user_id]);
  if (user.rows.length === 0) {
    throw new Error("user not exists");
  }
  const result = await pool.query(`
            INSERT INTO profiles(user_id,bio,address,phone,gender) VALUES($1,$2,$3,$4,$5)
            RETURNING *
         `, [user_id, bio, address, phone, gender]);
  return result;
};
var profileService = {
  createprofileDB
};

// src/modules/proflie/profile.controller.ts
var createProfile = async (req, res) => {
  try {
    const result = await profileService.createprofileDB(req.body);
    res.status(201).json({
      message: "new data is inserted",
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      error
    });
  }
};
var profileController = {
  createProfile
};

// src/modules/proflie/profile.route.ts
var router2 = Router2();
router2.post("/", profileController.createProfile);
var profileRouter = router2;

// src/modules/auth/auth.route.ts
import { Router as Router3 } from "express";

// src/modules/auth/auth.service.ts
import bcrypt2 from "bcrypt";
import jwt2 from "jsonwebtoken";
var authloginDB = async (payload) => {
  const { email, password } = payload;
  const userdata = await pool.query(`
    SELECT * FROM users WHERE email=$1`, [email]);
  if (userdata.rows.length === 0) {
    throw new Error("Invalid Credentials");
  }
  const user = userdata.rows[0];
  const matchpassword = await bcrypt2.compare(password, user.password);
  if (!matchpassword) {
    throw new Error("Invalid Credentials");
  }
  const jwtpayload = {
    id: user.id,
    name: user.name,
    is_active: user.is_active,
    email: user.email
  };
  const accessToken = jwt2.sign(jwtpayload, config_default.secret, { expiresIn: "1d" });
  const refreshToken = jwt2.sign(jwtpayload, config_default.refreshtokenscret, { expiresIn: "1d" });
  return { accessToken, refreshToken };
};
var generateFreshToken = async (token) => {
  if (!token) {
    throw new Error("Unauthoried");
  }
  const decoded = jwt2.verify(
    token,
    config_default.refreshtokenscret
  );
  const userData = await pool.query(`
            SELECT * FROM users WHERE email=$1`, [decoded.email]);
  const user = userData.rows[0];
  if (userData.rows.length === 0) {
    throw new Error("user not found");
  }
  if (!user.is_active) {
    throw new Error("user not active");
  }
  const jwtpayload = {
    id: user.id,
    name: user.name,
    is_active: user.is_active,
    email: user.email
  };
  const accessToken = jwt2.sign(jwtpayload, config_default.secret, { expiresIn: "1d" });
  return accessToken;
};
var authService = {
  authloginDB,
  generateFreshToken
};

// src/modules/auth/auth.controller.ts
var logincontroller = async (req, res) => {
  try {
    const result = await authService.authloginDB(req.body);
    const { refreshToken } = result;
    res.cookie("refreshtoken", refreshToken, {
      secure: false,
      httpOnly: true,
      sameSite: "lax"
    });
    res.status(201).json({
      message: "new data is inserted",
      data: result
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      error
    });
  }
};
var refreshtoken = async (req, res) => {
  try {
    const result = await authService.generateFreshToken(req.cookies.refreshtoken);
    res.status(201).json({
      message: "new data is inserted",
      data_token: result
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      error
    });
  }
};
var authController = {
  logincontroller,
  refreshtoken
};

// src/modules/auth/auth.route.ts
var router3 = Router3();
router3.post("/login", authController.logincontroller);
router3.post("/refreshtoken", authController.refreshtoken);
var loginRouter = router3;

// src/middleware/logger.ts
import fs from "fs";
var logger = (req, res, next) => {
  console.log("Time:", Date.now());
  const log = `
Method -> ${req.method}  - Time -> ${Date.now()}  - url ->${req.url}
`;
  fs.appendFile("logger.txt", log, ((err) => {
  }));
  next();
};
var logger_default = logger;

// src/app.ts
import cookieParser from "cookie-parser";
import cors from "cors";

// src/middleware/gobalerrorhander.ts
var gobalerror = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
};
var gobalerrorhander_default = gobalerror;

// src/app.ts
var app = express();
var port = config_default.ports;
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));
app.use(logger_default);
app.use(cookieParser());
var corsOptions = {
  origin: "http://example.com"
};
app.use(cors(corsOptions));
app.use(gobalerrorhander_default);
app.get("/", (req, res) => {
  res.status(200).json({
    message: "express server",
    "author": "borshan"
  });
});
app.use("/api/users", userRouter);
app.use("/api/profile", profileRouter);
app.use("/api/auth", loginRouter);
var app_default = app;

// src/server.ts
var main = () => {
  initDB();
  app_default.listen(config_default.ports, () => {
    console.log(`Example app listening on port ${config_default.ports}`);
  });
};
main();
//# sourceMappingURL=server.js.map