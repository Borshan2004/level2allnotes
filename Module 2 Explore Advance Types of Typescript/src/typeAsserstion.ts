//when we are sure only then we should use the tupe assertion

const kgToGmConverter = (input:number|string):string|number|undefined=>{

    if(typeof input === 'number'){
        return input*1000
    }

    else if(typeof input === 'string'){
        const [value]= input.split(' ')
        return `converted output: ${Number(value) * 1000} grams`;
    }



}

const result1 = kgToGmConverter(2) as number;
console.log(result1);

const result2 = kgToGmConverter("2 kg") as string;
console.log(result2)

//when de defer better type than type script than it is type assertion but when we are not sure then we should not use type assertion because it can lead to runtime errors.

type errornew ={
    message:string,
}

try{

}
catch(error){

    console.log((error as errornew).message)
}