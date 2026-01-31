function login(){
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" && password === ""){
        alert("please enter email and password");
        return
    }

    let storedData = JSON.parse(localStorage.getItem("registeredData"))
    if(!storedData){
        alert("no user registered yet");
        return
    }
    if(email === storedData.email && password === storedData.password){
        alert(`Login! Successfully Welcome ${storedData.fullName}`)
    }else{
        alert("Please enter valid email or password");
    }
}