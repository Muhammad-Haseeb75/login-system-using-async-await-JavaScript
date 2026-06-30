//                              Login system


function userLogin(email , password){
    const mail = "anjum@gmail.com"
    const pass = 12345

    return new Promise((resolve , reject)=>{
        setTimeout(() => {
            if(mail === email && pass === password){
           resolve("User Login Successfull")
           }else{
            reject(new Error("Invalid Credentials Email or Password Provided is Not Correct"))
           }            
        }, 2000);
    })
}


function getProfile(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve({
            id: 101,
            name: "Anjum",
            role: "Student"
        })
        }, 1000);
    })
}


function getDashboard(){
    return new Promise((reseolve)=>{ 
       setTimeout(() => {
         reseolve(["JavaScript Course","DSA Course","React Course"])
       }, 3000);    
    })
}


async function main() {
   try{
     const userLoginStatus = await userLogin("anjum@gmail.com" , 12345)
     console.log("Login SuccessFull")
     console.log("Loading Profile.....")


     const loadUserProfile = await getProfile()
     const {id , name , role} = loadUserProfile
     console.log(id)
     console.log(name)
     console.log(role)
     console.log("Hold on! User Dashboard is getting loaded for you!.....")

     const loadUserDashboard = await getDashboard()
     for(let i in loadUserDashboard){
        console.log(loadUserDashboard[i])
     }

   }catch(error){
    console.log(error.message)
   }

}

main()

