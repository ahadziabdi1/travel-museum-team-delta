export function validateEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if(!email){
      return "Email is required";
    }else if(!emailRegex.test(email)){
      return "Please enter a valid email";
    }
  
    return "";
  }   
  