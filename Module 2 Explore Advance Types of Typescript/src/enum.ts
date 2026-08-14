//set of fixed letrals in one place
//in enum we can use this both for type and value

enum UserRole{
    Admin = "Admin",
    Editor = "Editor",
    User = "User"
}


const canEdit = (role:UserRole)=>{

    if(role===UserRole.Admin||role===UserRole.Editor){
        return true;
    }
    else return false;
}

const reseult = canEdit(UserRole.Editor);
console.log(reseult);

//node --experimental-transform-types ./src/enum.ts