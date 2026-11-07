const express = require("express");
const { userAuth } = require("../middlewares/auth");
const paymentRouter = express.Router();
const razorpayInstance = require("../utils/razorpay");
const { membershipPackage } = require("../constants");
const Payment = require("../models/paymentModel");
const User = require("../models/user");
const {
  validateWebhookSignature,
} = require("razorpay/dist/utils/razorpay-utils");

paymentRouter.post("/payment/create", userAuth, async (req, res) => {
  try {
    const { firstName, lastName, emailId, _id } = req.user;
    const { membershipType } = req.body;

    const options = {
      amount: membershipPackage?.[membershipType] * 100,
      currency: "INR",
      receipt: "order_rcptid_11",
      notes: {
        firstName,
        lastName,
        emailId,
        membershipType,
      },
    };
    const order = await razorpayInstance.orders.create(options);

    const payment = new Payment({
      userId: _id,
      orderId: order.id,
      status: order.status,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      notes: order.notes,
    });
    const savedPayment = await payment.save();

    res.json({
      ...savedPayment.toJSON(),
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    res.status(400).json({ message: error.message, error });
  }
});

paymentRouter.post("/payment/webhook", async (req, res) => {
  try {
    console.log("Webhook Called");

    const webhookSignature = req.get("X-Razorpay-Signature");
    console.log("Webhook Signature", webhookSignature);

    const isWebhookValid = validateWebhookSignature(
      JSON.stringify(req.body),
      webhookSignature,
      process.env.RAZORPAY_WEBHOOK_SECRET,
    );
    console.log("CHECK_ISSUE",JSON.stringify(req.body),webhookSignature,process.env.RAZORPAY_WEBHOOK_SECRET);
    
    if (!isWebhookValid) {
      console.log("INvalid Webhook Signature");
      return res.status(400).json({ msg: "Webhook signature is invalid" });
    }
    console.log("Valid Webhook Signature");

    const paymentDetails = req.body.paload.payment.entity;

    const payment = await Payment.findOne({
      orderId: paymentDetails.order_id,
    });
    payment.status = paymentDetails.status;
    await payment.save();
    console.log("Payment saved");

    const user = await User.findOne({ _id: payment.userId });
    user.isPremium = true;
    user.membershipType = payment.notes.membershipType;
    console.log("User saved",user);

    await user.save();
    // Update the user as premium

    // if (req.body.event == "payment.captured") {
    // }
    // if (req.body.event == "payment.failed") {
    // }

    // return success response to razorpay

    return res.status(200).json({ msg: "Webhook received successfully" });
  } catch (error) {
    res.status(400).json({
      message: error.message,
      error,
    });
  }
});


paymentRouter.get("/payment/check-premium", userAuth ,async (req, res) => {
  try {
   const {user} = req;

   const findUserData = await User.findOne({_id:user._id})
   

   
     return res.status(200).json({ msg: "Premium User Fetched successfully" });
  } catch (error) {
    res.status(400).json({
      message: error.message,
      error,
    });
  }
});


module.exports = paymentRouter;
