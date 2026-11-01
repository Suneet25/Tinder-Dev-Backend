const express = require("express");
const { userAuth } = require("../middlewares/auth");
const paymentRouter = express.Router();
const razorpayInstance = require("../utils/razorpay");
const { membershipPackage } = require("../constants");
const Payment = require("../models/paymentModel")

paymentRouter.post("/payment/create", userAuth, async (req, res) => {
  try {
    const { firstName, lastName, emailId,_id } = req.user;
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
    userId:_id,
    orderId: order.id,
    status: order.status,
    amount: order.amount,
    currency: order.currency,
    receipt: order.receipt,
    notes: order.notes,
   }) 
   const savedPayment = await payment.save();

   res.json({
   ...savedPayment.toJSON(),keyId:process.env.RAZORPAY_KEY_ID
   })

  } catch (error) {
    res.status(400).json({ message: error.message, error });
  }
});

module.exports = paymentRouter;
