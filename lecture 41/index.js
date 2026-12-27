const form = document.querySelector("#form");
const Username = document.querySelector("#Username")
const bio = document.querySelector("#bio");
const charCount = document.querySelector("#CharCount")
const checkbox= document.querySelector("#checkbox")
const limit = 250;
charCount.textContent = `${limit} remaining character`
function validUsername(Username){
    if(Username.value.trim().length === 0){
        errorMessage.textContent = "Enter your name"
        return false;

    }
    return true;
}


form.addEventListener("click",(s)=>{
    s.preventDefault();
    const isUsernameValid = validUsername(Username);
    
})







// const passwordHint = document.querySelector("#password-hint")
// const password = document.querySelector("#password")
// form.addEventListener("submit",(e)=> {
//     e.preventDefault();
    
  
//     const password  = document.querySelector("#password").value
//     const email = document.querySelector("#Email").value
//     console.log({Uername:Username.value,password: password.value,email});
// });

// bio.addEventListener("input",()=>{

//     const remaining = limit-bio.value.length;
//     charCount.textContent = `${remaining} character remaining`
// })


// checkbox.addEventListener("input",()=>{
//     console.log(checkbox.checked)
// })
// Username.addEventListener("input",()=>{
//     console.log("change event",Username.value)
// })

// password.addEventListener("focus" ,(e)=>{
//     passwordHint.classList.remove("hidden");
// })
// password.addEventListener("blur" ,(e)=>{
//     passwordHint.classList.add("hidden");
// })
 
