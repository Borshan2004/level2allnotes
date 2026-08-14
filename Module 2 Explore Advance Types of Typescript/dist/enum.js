"use strict";
//set of fixed letrals in one place
//in enum we can use this both for type and value
Object.defineProperty(exports, "__esModule", { value: true });
var UserRole;
(function (UserRole) {
    UserRole["Admin"] = "Admin";
    UserRole["Editor"] = "Editor";
    UserRole["User"] = "User";
})(UserRole || (UserRole = {}));
const canEdit = (role) => {
    if (role === UserRole.Admin || role === UserRole.Editor) {
        return true;
    }
    else
        return false;
};
const reseult = canEdit(UserRole.Editor);
console.log(reseult);
//node --experimental-transform-types ./src/enum.ts
//# sourceMappingURL=enum.js.map