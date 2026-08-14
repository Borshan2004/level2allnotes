//TODO initiate empty object
//TODO Check if the response already exist or not 
//TODO If it exitsts then increment the count 
//TODO If not the initialize it and with 1

//? input
const surveyResponses = [
  "A",
  "C",
  "B",
  "A",
  "B",
  "B",
  "C",
  "A",
  "B",
  "D",
  "A",
  "C",
  "B",
  "A",
];


const counter = surveyResponses.reduce((acumolator,item)=>{
    // if(acumolator[item]){
        
    //     acumolator[item]= acumolator[item]+1;
    
    // }
    // else{
        
    //     acumolator[item]=1;
    // }

    acumolator[item] = (acumolator[item]||0)+1

    return acumolator;
},{})

console.log(counter)