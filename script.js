const password = document.getElementById('password');
const eyeicon = document.getElementById('eyeicon');

eyeicon.addEventListener('click',()=>{
  if(password.type === "password"){
    password.type = "text";
    eyeicon.src = "eye-open-svgrepo-com.svg"
  }else{
    password.type = "password";
    eyeicon.src = "eye-off-svgrepo-com.svg"
  }
})