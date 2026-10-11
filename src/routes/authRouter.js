const express = require("express");
const authRouter = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/user.js");
const {
  validateSignUpRequestData,
  validateLoginRequestData,
} = require("../utils/validation.js");
const saltRounds = 10;
authRouter.post("/signup", async (req, res) => {
  try {
    //Validation of the request
    validateSignUpRequestData(req);

    const { firstName, lastName, emailId, password, age, gender } = req.body;

    //Encrypt the password
    const bcryptedPassword = await bcrypt.hash(password, saltRounds);

    //Creating new instance of the user model
    const user = new User({
      firstName,
      lastName,
      emailId,
      password: bcryptedPassword,
      age,
      gender,
    });

    await user.save();
    res.send("Signed Up Successfully!");
  } catch (err) {
    res.status(400).send("Error creating user account: " + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    validateLoginRequestData(req);
    const { emailId, password } = req.body;
    //Validation of the request
    const user = await User.findOne({ emailId });
    if (!user) {
      throw new Error("Invalid credentials!");
    }
    const isPasswordValid = await user.validatePassword(password);
    if (isPasswordValid) {
      const token = await user.getJWT();
      res.cookie("token", token, {
        expires: new Date(Date.now() + 8 * 3600000),
      });
      res.send(user);
    } else {
      throw new Error("Invalid credentials!");
    }
  } catch (error) {
  

    res.status(400).send("Error logging in to user account: " + error.message);
  }
});

authRouter.post("/logout", async (req, res) => {
  try {
    res.cookie("token", null, {
      expires: new Date(Date.now()),
    }).send("Logged Out!");
  } catch (error) {}
});

module.exports = authRouter ;