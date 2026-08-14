// class Animal{

//     public  name:string;
//     public species:string;
//     public sound:string;

//     constructor(name:string,species:string,sound:string){
//         this.name=name;
//         this.species=species;
//         this.sound= sound;
//     }


    //method

//     makesound(){
//         console.log(`helelo ${this.name}`)
//     }

// }

//parameter properties

class Animal{

    // public  name:string;
    // public species:string;
    // public sound:string;

    constructor(public name:string,public species:string,public sound:string){
        // this.name=name;
        // this.species=species;
        // this.sound= sound;
    }


    //method

    makesound(){
        console.log(`helelo ${this.name}`)
    }

}



const animal1 = new Animal("Dog","good","gou gou")


console.log(animal1.name)

animal1.makesound();