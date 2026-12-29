// delete box 
let deleteHeading = document.getElementById("deleteHeading")
let deleteText = document.getElementById("deleteText")
let deleteInput = document.getElementById("deleteInput")
let deleteBtn = document.getElementById("deleteBtn")

deleteInput.addEventListener("input", ()=>{
    if ( deleteInput .value =="Delete") {
        deleteBtn.removeAttribute("disabled")
    } 
    else { 
        deleteBtn.setAttribute("disabled",true)
     }
}) 
deleteBtn.addEventListener("click", () => {

    deleteHeading.remove();
    deleteText.remove();
    deleteInput.remove();
    deleteBtn.remove();

});

// delete box 

// login box 
let info = document.getElementById("info")
let password = document.getElementById("password")
let loginBtn = document.getElementById("loginBtn")
let errorMsg = document.getElementById("errorMsg")
let success = document.getElementById("success")

loginBtn.addEventListener("click", ()=>{
    
    if (info.value.includes("@") && password.value.length >= 8  ) {
        
        success.style.display="block"
        errorMsg.style.display="none"

    }
    else{
          success.style.display="none"
          errorMsg.style.display="block"
    }

})

let showPassword = document.getElementById("showPassword");


showPassword.addEventListener("change", ()=>{
    if (showPassword.checked) {
        password.type="text"
    }
    else {
        password.type="password"
    }
}

)

// login box 