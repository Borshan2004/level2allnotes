
type Union = "User"| "Admin"

const getdashboard = (role:Union)=>{
    if(role === "Admin"){
        return "Admin Dashboard"
    }   
    else if(role === "User"){
        return "User Dashboard"
    }
}

getdashboard("Admin") // Admin Dashboard


type Employee = {

    id:string,
    name:string,
    phoneNo:string,

}

type Manager = {
    degisnation:string,
    teamSize : number
}

type EmployeeandManager = Employee& Manager

const employee1:EmployeeandManager={

    id:"12345",
    name:"Borshan",
    phoneNo:"01712345678",
    degisnation:"Software Engineer",
    teamSize:5


}
