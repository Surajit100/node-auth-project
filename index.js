const express = require("express");
const app = express();
require("./db");
const User = require("./models/User");
app.use(express.json());
require("dotenv").config();


const auth =require("./middleware/auth");
const PORT = 3000;

const bcrypt = require("bcryptjs");

// app.post("/register", async (req, res) => {
//     try {
//         const user = new User(req.body);
//         await user.save();
//         res.status(201).json({
//             message: "User Registered",
//             user
//         });
//     } catch (error) {
//         res.status(500).json({
//             error: error.message
//         });
//     }
// });

app.post("/register", async (req, res) => {

    try {

        const hashedPassword =await bcrypt.hash(
                req.body.password,
                10
            );

        const user = new User({
            username: req.body.username,
            email: req.body.email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "User Registered"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

const jwt = require("jsonwebtoken");

app.post("/login", async (req, res) => {

    try {

        const user = await User.findOne({
            email: req.body.email
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }
        const token = jwt.sign(
        {
            userId: user._id,
            email: user.email
        },
        process.env.JWT_SECRET
        );

        
        res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

app.get("/profile", auth, async (req, res) => {

    const user = await User.findById(
        req.user.userId
    ).select("-password");

    res.json(user);

});


app.listen(PORT,()=>{
    console.log("Server Running on Port http://localhost:"+PORT);
});