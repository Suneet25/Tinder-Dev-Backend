const express = require("express");
const { userAuth } = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");
const { Connection } = require("mongoose");
const sendEmail = require("../utils/sesEmail")

const requestRouter = express.Router();

requestRouter.post(
  "/request/send/:status/:toUserId",
  userAuth,
  async (req, res) => {
    try {
      const status = req.params.status;
      const toUserId = req.params.toUserId;
      const fromUserId = req.user._id;

      const userExists = await User.findById({ _id: toUserId });
      //Check if user exists
      if (!userExists) {
        return res.status(400).send("User Doesn't exist!");
      }

      //Can only send the request with two statuses ignored and interested

      const checkStatuses = ["ignored", "interested"];

      if (!checkStatuses?.includes(status)) {
        return res.status(400).send("Invalid Status!");
      }
      //Check if the request has been sent before like if the user has already sent the request or have recieved the request

      const connectionExists = await ConnectionRequest.findOne({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });

      if (connectionExists) {
        return res
          .status(400)
          .send("Already sent connection, please check the requests!");
      }

      const connectionRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequest.save();
const emailSent = await sendEmail.run()
console.log("lkasjdlkasd",emailSent);

      res.json({ message: "Request Sent successfully!", data });
    } catch (error) {
      res.status(400).json({ message: error.message, error });
    }
  },
);

requestRouter.post(
  "/request/review/:status/:requestId",
  userAuth,
  async (req, res) => {
    try {
      const { status, requestId } = req.params;
      const validStatus = ["accepted", "rejected"];
      const loggedInUser = req.user;
      //Check Valid Status
      if (!validStatus?.includes(status))
        return res.status(400).json({ message: "Invalid Status" });

      //find Valid Connection
      const findConnection =await ConnectionRequest.findOne({
        _id: requestId,
        toUserId: loggedInUser?._id,
        status: "interested",
      });

      if (!findConnection)
        return res
          .status(400)
          .json({ message: "Connection request not found!" });

      findConnection.status = status;

      const data = await findConnection.save();
      res.json({ message: `Request ${status} successfully!`,data });
    } catch (error) {
      res.status(400).json({ message: error.message, error });
    }
  },
);

module.exports = requestRouter;
