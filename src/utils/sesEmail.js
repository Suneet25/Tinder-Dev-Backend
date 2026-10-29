const { SendEmailCommand } = require("@aws-sdk/client-ses");
const { sesClient } = require ("./sesClient.js");

const createSendEmailCommand = (toAddress , fromAddress) => {
  return new SendEmailCommand({
    Destination: {
      /* required */
      CcAddresses: [
        /* more items */
      ],
      ToAddresses: [
        toAddress,
        /* more To-email addresses */
      ],
    },
    Message: {
      /* required */
      Body: {
        /* required */
        Html: {
          Charset: "UTF-8",
          Data: "<h1>This is HTML email</h1>",
        },
        Text: {
          Charset: "UTF-8",
          Data: "This is text email",
        },
      },
      Subject: {
        Charset: "UTF-8",
        Data: "You have got an request from matchiffy.in",
      },
    },
    Source: fromAddress,
    ReplyToAddresses: [
      /* more items */
    ],
  });
};

const run = async () => {
  const sendEmailCommand = createSendEmailCommand(
    "suneetpanigrahi2505@gmail.com",
    "suneetpanigrahi53@gmail.com",
  );

  try {
    return await sesClient.send(sendEmailCommand);
  } catch (caught) {
    if (caught instanceof Error && caught.name === "MessageRejected") {
     
      const messageRejectedError = caught;
      return messageRejectedError;
    }
    throw caught;
  }
};

// snippet-end:[ses.JavaScript.email.sendEmailV3]
module.exports =  { run };