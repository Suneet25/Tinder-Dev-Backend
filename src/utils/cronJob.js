const { subDays, startOfDay, endOfDay } = require("date-fns")
const cron = require("node-cron");
const connectionRequest = require("../models/connectionRequest");
const sendEmail = require("./sesEmail")

// Will get all the interested request of yesterday's on email at 8:00 AM
cron.schedule("0 8 * * *",async()=>{
    try {
        const yesterday = subDays(new Date(),1);
        const startOfTheDay = startOfDay(yesterday);
        const endOfTheDay = endOfDay(yesterday);

        const pendingRequests = await connectionRequest.find({
            status:"interested",
            createdAt : {
                $gte:startOfTheDay,
                $lt:endOfTheDay
            }
        }).populate("fromUserId toUserId")

const listOfEmails =[...new Set(pendingRequests?.map((request)=>
            request.toUserId.emailId
        ))]

        for (const email of listOfEmails){
            try {
                 const res = await sendEmail.run(`You have got an friend request from ${email} , Please login to matchiffy.in and continue`)
                 
            } catch (error) {
                console.error(error)
            }
        }

    } catch (error) {
        console.error(error)
    }
})


