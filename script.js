function saveData(){
    //get value from user
    let fullName= document.getElementById("name").value.trim();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPass = document.getElementById("ConfirmPass").value;

    if(fullName === "" || email === "" || password === "" || confirmPass === ""){
        alert("Please fill all the requirements");
        return
    }
    if( confirmPass !== password){
        alert("Your Confirm Password is incorrect");
        return
    }


    let register = {
        fullName : fullName,
        email: email,
        password : password,
        confirmPass :confirmPass
    }
    localStorage.setItem("registeredData",JSON.stringify(register));


    let data = JSON.parse(localStorage.getItem("registeredData"));
    alert("Data Saved Successfully");
    console.log(data)
    // checking the conditions

    
    
    

   
}
