import nodemailer from "nodemailer";

// config SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.ethereal.email",
  port: 587,
  secure: false, //true for port 465, any other is false
  auth: {
    user: "edythe.schamberger@ethereal.email",
    pass: "jPCfDXKgXFTd3JbyYt",
  },
});

// create the email processor - send out the email
const emailProcessor = async (templateObj) => {
  const info = await transporter.sendMail(templateObj);
  console.log(info);
  console.log(info.messageId);
};

// functions to create email template
export const userUpdateTemplate = () => {
  const obj = {
    from: '"Maca Lopez" <edythe.schamberger@ethereal.email>', //sender address
    to: "rec1@test.com, rec2@example.com, edythe.schamberger@ethereal.email", //receiver list
    subject: "Hello for you",
    text: "Hello World text", //plain text body
    html: '<div><h1>Hello World</h1>  <hr />  <p style="color:red">    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nostrum itaque    vero, hic illo facilis minus ullam culpa accusamus, officia, quaerat    quibusdam maxime quisquam. Est, rem quo! Ab numquam sapiente corporis?  </p>  <br /><br /><br /><p>    Kind Regards, <br />Maca Lopez    <br /><a href="http://www.google.com" target="_blank" rel="noopener noreferrer">Google</a></p></div>', //html body
  };
  emailProcessor(obj);
};
