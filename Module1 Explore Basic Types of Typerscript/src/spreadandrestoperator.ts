const friend = ["oliver","angkon","kaybo"]

const varsityfriend = [ "farhan","pranto","tasdiq","morshed"]


friend.push(...varsityfriend)

console.log(friend)


const user = {
    name:"Borshan",
    age:23,
    city:"Dhaka"
}

const updatedUser = {
   
    country:"Bangladesh",
    city:"Chittagong"
}

const userinfo = {...user,...updatedUser}

console.log(userinfo)

//use of the rest operator 


const sendInvite = (...names:string[])=>{


    names.forEach((name:string)=>{
        console.log(`Dear ${name}, you are invited to the party!`)
    })
    

}

sendInvite("oliver","angkon","kaybo","farhan","pranto","tasdiq","morshed")