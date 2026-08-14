//Js - TS
//Js-> String,number ,boolean ,underfined,null
//Ts-> never , unknown, void

//type scipts help to find the bug before write the code fully


//?what is in typescript impleside 
//if we dont say ahout hte data type in the typescrpt it is inpleside

let username = "satyarth"

//username=20//this can give me the error

let admin = true;
admin = false;



//?infer

//? what is expleside
//if we say about the data type in the typescript it is expleside


let value:number =20;

//value = "hell0" //this can not be possbile as we define this as a value






let x= undefined; //by writting this now we can write any thing in here 

x=20;
x="hasan"

//but when we use the undifined in the type it is different

let y:undefined=undefined; //by writting this now we can not write any thing in here


