const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


async function register(req, res) {
    // Find Email and Password
  try {
    const email = req.body.email;
    const password = req.body.password;

    // Return 400 if no email and password combined
    if(!email || !password){
        return res.status(400).json({message: "Please provide both email and password."});
    }

    // If the User exists return 409 and state the email already exists
    const existingUser = await User.findOne({email});

    if(existingUser){
        return res.status(409).json({message: "An email already exists with this account"});
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create a new user with the hashed password
    const newUser = await User.create({
        email,
        passwordHash: hashedPassword
    });

    // Return 201 when registered
    return res.status(201).json({
        message: "User registered successfully"
    });

    // Return 500 if server error
  } catch (err) {
    console.error("Error in register:", err.message);
    return res.status(500).json({message: "Server Error."});
  }
}

async function login(req, res) {
  try {
    const email = req.body.email;
    const password = req.body.password;

    if(!email || !password){
        return res.status(400).json({message: "Please provide both email and password."});
    }


    // Looks up user by email
    const user = await User.findOne({ email });

    if(!user){
        return res.status(401).json({message: "Invalid Email or Password."})
    }

    // Compare password with bcrypt.compare
    const isMatch = await bcrypt.compare(password, user.passwordHash);

        


    // If mismatch, return 401
    if (!isMatch) {
        return res
            .status(401)
            .json({ message: "Invalid Email or Password." });
        }
    
    // Creates a JWT with payload { userId, email }

    const token = jwt.sign(
        {
            userId: user._id,
            email: user.email,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d",
        }
    );

    return res.status(200).json({token});

  } catch (err) {
    console.error("Error in login:", err.message);
    return res
    .status(500)
    .json({ message: "Server error." });
  }
}

// export both functions
module.exports = {
  register,
  login,
};