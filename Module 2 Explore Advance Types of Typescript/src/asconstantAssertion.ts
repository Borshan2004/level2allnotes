//when we use the constant we can readonly we dont write

//fixed string value is called as literal type


/**
 * 1. typeof operator
 * 2. keyof operator
 */

// const user={
//     id:22,
//      name:"fdafd"
// }as const;

// typeof user;
/*
{
  id: number;
  name: string
}
*/

// Assuming a UserRoles object exists like this:
// const UserRoles = { Admin: 'Admin', Editor: 'Editor', Viewer: 'Viewer' }

// typeof UserRoles
/*
{
  Admin: 'Admin'; //laterral string wher the string is used as a fiexd type value
  Editor: "Editor",
  Viewer: "Viewer",
}


keyof typeof UserRoles-> key sumation union

'Admin' | 'Editor' | 'Viewer'

UserRoles['Admin'] >>> "ADMIN"

typeof UserRoles[keyof typeof UserRole]

*/
const UserRole={
    Admin : "ADMIN",
    Editor : "EDITOR",
    User : "USER"
}as const;


//here we use typeof because the whole thing is the type of role
const canEdit = (role:typeof UserRole[keyof typeof UserRole])=>{

    if(role===UserRole.Admin||role===UserRole.Editor){
        return true;
    }
    else return false;
}

const reseult = canEdit(UserRole.Admin);
console.log(reseult);

//by this this modern we can use it like the erum where erum is used for both type and value 
//here we fist constant the vlaue then for type we use the typeof after that for the union we use the keyof so that only we can use know whcih value of the key we need to use 
//this now work like erum