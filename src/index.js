const express = require("express");
const authRouter = require("./routes/authRouter.js")
const profileRouter = require("./routes/profileRouter.js");
const { connectDB } = require("./config/database.js");
const cookieParser = require("cookie-parser");
const requestRouter = require("./routes/requestRouter.js");
const userRouter = require("./routes/userRouter.js");

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(authRouter);
app.use(profileRouter);
app.use(requestRouter);
app.use(userRouter);

const PORT = process.env.PORT;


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
