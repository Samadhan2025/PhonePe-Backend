const User = require('../models/User');
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken');


const generateToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1h' });
}

const registerUser = async (req, res) => {
    try {
        const { name, email, phonenumber, password } = req.body;    
        //check if all fields are provided
        if (!name || !email || !phonenumber || !password) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }
        // Check if user already exists
        const existingUser = await User.findOne({ $or: [{ email }, { phonenumber }] });
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email or phone number already exists' });
        }
        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, 10);

        const sanitizedName = email.toLowerCase();
        const upiId = `${sanitizedName.split('@')[0]}@phonepe`;


        // Create new user
        const newUser = await User.create({
            name,
            email,
            phonenumber,
            password: hashedPassword,
            upiId
        });

        if(newUser) {
            res.status(201).json({  
                    message: 'User registered successfully',
                    id: newUser._id,    
                    name: newUser.name,
                    email: newUser.email,
                    phonenumber: newUser.phonenumber,
                    upiId: newUser.upiId,
                    token: generateToken(newUser._id),  
                    balance: newUser.balance,
                    hasMpin: false
                });
        } else {
            res.status(400).json({ message: 'Error creating user' });
        }

      } catch (error) {
        res.status(500).json({ message: 'Error registering user' });    

    }
};

module.exports = {
    registerUser
};