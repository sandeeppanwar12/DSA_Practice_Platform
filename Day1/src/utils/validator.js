const validator=require("validator");
const validate=(data)=>{
    const mandatoryFields=["firstName","emailId","password"];
    const isAllowed=mandatoryFields.every((field)=>Object.keys(data).includes(field));
    if(!isAllowed){ 
        throw new Error("Missing mandatory fields");
    }
    if(!validator.isEmail(data.emailId)){
        throw new Error("Invalid email");
    }
    // if(!validator.isStrongPassword(data.password))
    //  {
    //     throw new Error("Password is not strong enough");
    //  }
    if(!validator.isLength(data.firstName,{min:3,max:30}))
    {
        throw new Error("First name must be between 3 and 30 characters");
    }
    };
module.exports=validate;