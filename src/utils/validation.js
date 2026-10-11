const validator = require("validator");

const validateSignUpRequestData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;
  if (!firstName || !lastName) {
    throw new Error("Name is not valid!");
  } else if (!password) {
    throw new Error("Please enter password");
  } else if (!emailId) {
    throw new Error("Please enter email");
  } else if (!validator.isEmail(emailId)) {
    throw new Error("Email is not valid!");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("Please enter a strong password");
  }
};
const validateLoginRequestData = (req) => {
  const { emailId, password } = req.body;
  
  if (!password) {
    throw new Error("Please enter password");
  } else if (!emailId) {
    throw new Error("Please enter email");
  }
};

const validateProfileEditData = (req) => {
          const editableUserData = ["firstName","lastName","age","gender","hobbies","emailId"];
   

          const isEditable =  Object.keys(req.body)?.every((key)=>editableUserData?.includes?.(key))

          return isEditable

}

module.exports = {
  validateSignUpRequestData,
  validateLoginRequestData,
  validateProfileEditData
};

