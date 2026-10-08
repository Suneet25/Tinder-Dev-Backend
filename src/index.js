const express = require("express");
const bcrypt = require("bcrypt");
const User = require("./models/user.js");

const { adminAuth } = require("./middlewares/auth.js");
const { connectDB } = require("./config/database.js");
const {
  validateSignUpRequestData,
  validateLoginRequestData,
} = require("./utils/validation.js");

const app = express();
app.use(express.json());

const PORT = process.env.PORT;
const saltRounds = 10;

app.post("/signup", async (req, res) => {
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

app.post("/login", async (req, res) => {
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
    console.log("lksadjlkas");

    res.status(400).send("Error logging in to user account: " + error.message);
  }
});

app.post("/logout", async (req, res) => {
  try {
    res.cookie("token", null, {
      expires: new Date(Date.now()),
    });
  } catch (error) {}
});

//handle overall errors
app.use("/", (error, req, res, next) => {
  if (error) {
    res.status(500).send("Something Went Wrong!");
  }
});

connectDB()
  .then(() => {
    console.log("DATABASE CONNECTED");

    app.listen(PORT, () => {
      console.log(`Server has started on port ${PORT}`);
    });
  })
  .catch((err) => console.log(err.message ?? "ERROR CONNECTING TO DATABASE"));
