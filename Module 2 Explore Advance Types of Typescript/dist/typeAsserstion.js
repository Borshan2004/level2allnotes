"use strict";
//when we are sure only then we should use the tupe assertion
Object.defineProperty(exports, "__esModule", { value: true });
const kgToGmConverter = (input) => {
    if (typeof input === 'number') {
        return input * 1000;
    }
    else if (typeof input === 'string') {
        const [value] = input.split(' ');
        return `converted output: ${Number(value) * 1000} grams`;
    }
};
const result1 = kgToGmConverter(2);
console.log(result1);
const result2 = kgToGmConverter("2 kg");
console.log(result2);
try {
}
catch (error) {
    console.log(error.message);
}
//# sourceMappingURL=typeAsserstion.js.map