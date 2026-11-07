require('dotenv').config()
const { connectDB } = require("./config/database.js");
const express = require("express");
const cors = require("cors");
const authRouter = require("./routes/authRouter.js")
const profileRouter = require("./routes/profileRouter.js");
const cookieParser = require("cookie-parser");
const requestRouter = require("./routes/requestRouter.js");
const userRouter = require("./routes/userRouter.js");
const paymentRouter = require('./routes/payment.js');
require("./utils/cronJob.js")

const app = express();
app.use(
  express.json({
  
    verify: (req, res, buf) => {
      req.rawBody = buf.toString("utf8");
    },
  }),
);
app.use(cookieParser());
app.use(authRouter);
app.use(profileRouter);
app.use(requestRouter);
app.use(userRouter);
app.use(paymentRouter);
app.use(cors({
   origin:"http://localhost:5173/",
   credentials:true
}));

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
