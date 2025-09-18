let email = document.querySelector(".Email");
const btn = document.getElementById("btn")
const error = document.querySelector(".err")
const form = document.querySelector(".The_form")
const emailRegex = /@gmail\.com$/;




  function validateEmail() {
    
    if (!email.value.match(emailRegex)) {
      error.innerHTML = "please enter a valid email"
      error.style.color = "red"
      email.style.borderColor = "red";
      return false;
      
    }else{
      error.innerHTML = ""
      email.style.borderColor = "green";
      const successPageUrl = "success.html?email=" + encodeURIComponent(email.value);
      window.location.href = successPageUrl;
    return true;
    }
    
  }
