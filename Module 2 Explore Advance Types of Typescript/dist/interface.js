"use strict";
//interface -> object type : array, function, object
Object.defineProperty(exports, "__esModule", { value: true });
const user1 = {
    name: "Borshan",
    age: 22,
    role: "Senior Software Engineer"
};
//const friends: Friends = ['Borshan', 'Sabbir', 'Shawon']
const friends = ['Borshan', 'Sabbir', 'Shawon'];
const add = (a, b) => {
    return a + b;
};
//array and function type allis use is recommended to use type alias but for object type it is recommended to use interface because interface can be extended but type alias can not be extended.
//object we can use interface but for array and function type it is recommended to use type alias because it is more readable and easier to understand.
//# sourceMappingURL=interface.js.map