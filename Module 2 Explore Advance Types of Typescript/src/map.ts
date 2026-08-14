const numberofarray: number[] = [ 10,20,30,70]

const convertthenumberarraytostring:string[] = 

numberofarray.map(num=>num.toString())

console.log(convertthenumberarraytostring);

type AreaOfNum = {
    height:number,
    width: number
}

//this is the use of the map in the type 


type Area<T> = {
    //[key in 'height'|'width']:string
    [key in keyof T]:T[key]
}

//key in keyof => "height" | "width"
//T[key]     key
//when for "height" => string
//when for "width" => number 
//this will be as per the type is set of in the area-1 type int the generic

const area1: Area<{
    height:string, 
    width:number
}> = {
    height:"50",
    width:20
}