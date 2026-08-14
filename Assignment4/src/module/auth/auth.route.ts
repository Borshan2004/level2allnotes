import { Router } from 'express';

const route = Router();

import { authController } from './auth.controller';
import { auth } from '../../middleware/auth';
import { Userrole } from '../../../generated/prisma/enums';

route.post('/register',authController.Registar_controller);
route.post('/login',authController.Login_controller);
route.post('/refresh-token',authController.refresh_token_controller);
route.get('/me',auth(Userrole.Admin,Userrole.Landlord,Userrole.Ternant),authController.currentuserdeatils)


export const authRoute = route;