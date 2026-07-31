const mongoose = require("mongoose");
const generate = require("../helpers/generate");
const forgotPasswordSchema = new mongoose.Schema(
    {
        email: String, 
        otp: String,
        expireAt: {
            type: Date,
            expires: 180
        }
    },
    { timestamps: true }
);
const Forgot Password = mongoose.model("Forgot Password", forgot PasswordSchema, "forgot-password");
module.exports = Forgot Password;