import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "Gmail",
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL, // generated ethereal user
    pass: process.env.PASSWORD, // generated ethereal password
  },
});

export const sendOtpMail=async(to,otp)=>{
    await transporter.sendMail({
        from: process.env.EMAIL,
        to,
        subject: "Your OTP for password reset",
        html: `<h3>Your OTP for password reset is <b>${otp}</b>. It is valid for 10 minutes only.</h3>`,
    })
}