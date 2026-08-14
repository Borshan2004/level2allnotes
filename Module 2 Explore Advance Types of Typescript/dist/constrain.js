"use strict";
//for set the rules
Object.defineProperty(exports, "__esModule", { value: true });
//by using the extends keyword we can set the rules for the generic type and we can make sure that the generic type will have the properties that we want to have in that type and we can use that type for any type that we want to use that for and we can make sure that the generic type will have the properties that we want to have in that type and we can use that type for any type that we want to use that for
const addStudent = (studentinfo) => {
    return {
        course: "Typescript",
        ...studentinfo
    };
};
const stuent1 = {
    name: "Borshan",
    age: 22,
    city: "Dhaka",
    hascar: true,
    company: "Programming Hero",
    position: "Student",
    id: 1
};
const studnet2 = {
    name: "Sabbir",
    age: 23,
    city: "Dhaka",
    hascar: false,
    married: true,
    company: "Programming Hero",
    position: "Student",
    id: 2
};
const res5 = addStudent(stuent1);
console.log(res5);
//# sourceMappingURL=constrain.js.map