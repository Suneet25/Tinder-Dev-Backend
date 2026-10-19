const express = require("express");
const { userAuth } = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");

const userRouter = express.Router();

const sendUserInfo = ["firstName", "lastName", "age", "gender"];

userRouter.get("/user/requests/received", userAuth, async (req, res) => {
  try {
    const loggedInUser = req.user;

    const connectionRequests = await ConnectionRequest.find({
      toUserId: loggedInUser?._id,
      status: "interested",
    }).populate("fromUserId", sendUserInfo);

    if (!connectionRequests) {
      return res.status(400).json({ message: "Connections not found" });
    }
    res.json({
      message: "Connections fetched successfully!",
      data: connectionRequests,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
      error,
    });
  }
});

userRouter.get("/user/connections", userAuth, async (req, res) => {
  try {
    const loggedInUser = req.user;
    const findConenctions = await ConnectionRequest.find({
      $or: [
        { fromUserId: loggedInUser?._id, status: "accepted" },
        { toUserId: loggedInUser?._id, status: "accepted" },
      ],
    })
      .populate("fromUserId", sendUserInfo)
      .populate("toUserId", sendUserInfo);
    const connections = findConenctions?.map((connection) => {
      if (
        connection?.fromUserId?._id.toString() === loggedInUser?._id?.toString()
      )
        return connection?.toUserId;
      return connection?.fromUserId;
    });
    res.json({
      message: "Connections fetched successfully!",
      data: connections,
    });
  } catch (error) {
    res.status(400).json({ message: error.message, error });
  }
});

module.exports = userRouter;

userRouter.get("/feed", userAuth, async (req, res) => {
  try {
    const page = parseInt(req?.query?.page) ?? 1;
    let limit = parseInt(req?.query?.limit) ?? 10;

    const skip = (page-1) * limit;
    limit = limit > 50 ? 50 : limit;

    const loggedInUser = req.user;

    const notShowConnectionsOnFeed = await ConnectionRequest.find({
      $or: [{ fromUserId: loggedInUser?._id }, { toUserId: loggedInUser?._id }],
    }).select("fromUserId toUserId");

    const mySet = new Set();

    notShowConnectionsOnFeed.forEach((connection) => {
      mySet.add(connection?.fromUserId.toString());
      mySet.add(connection?.toUserId.toString());
    });

    const findUserWithConnectionsForFeed = await User.find({
      $and: [
        {
          _id: { $ne: loggedInUser?._id },
        },
        { _id: { $nin: Array.from(mySet) } },
      ],
    }).select(sendUserInfo).skip(skip).limit(limit);

    res.send(findUserWithConnectionsForFeed);
  } catch (error) {
    res.status(400).json({ message: error.message, error });
  }
});
