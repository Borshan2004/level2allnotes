//!by using the angular bracket we can define someting dinamically 

//here we are sending objects dinamically using the generics

interface Developer<T,X=null> {
    name:string,
    salary:number,
    device:{
        brand:string,
        model:string,
        releasedYear:string
    }
    smartWatch:T,
    bike?:X
}

interface localwatch {

    heartrate:number,
    stopwatch:boolean

}

const PoorDeveloper:Developer<localwatch>={
    name:"Borshan",
    salary:1000,
    device:{        
        brand:"Xiaomi",
        model:"Redmi Note 10 Pro",
        releasedYear:"2021"     
    },
    smartWatch:{
        heartrate:80,
        stopwatch:true
    }

}


interface Internationalwatch {

    heartrate:number,
    stopwatch:boolean,
    gps:boolean,
    compass:boolean

}

interface hoonda{
    model:string,
    year:string
}

const RichDeveloper:Developer<Internationalwatch,hoonda>={
    name:"Borshan Sabbir",
    salary:1000,
    device:{        
        brand:"Apple",
        model:"Apple Watch Series 6",
        releasedYear:"2021"     
    },
    smartWatch:{
        heartrate:80,
        stopwatch:true,
        gps:true,
        compass:true
    },
    bike:{
        model:"Honda CBR",
        year:"2020"
    }

}