const User = require('../models/User');
const bcrypt = require('bcrypt');


exports.register = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ username, email, password: hashed });
        res.json({ message: "Registered successfully" });
    } catch (err) {
        res.status(400).json({ error: "Username or email may already exist" });
    }
};


exports.login = async (req, res) => {
    const { identifier, username, email, password } = req.body;
    try {
        console.log("Login request received:", { identifier, username, email });
        console.log("Session ID before login:", req.sessionID);


        // Support both identifier field (from frontend) and separate username/email fields (from ThunderClient)
        const loginIdentifier = identifier || username || email;


        // Find user by username or email
        const user = await User.findOne({
            $or: [
                { username: loginIdentifier },
                { email: loginIdentifier }
            ]
        });
        if (!user) return res.status(400).json({ error: "User not found" });


        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });


        // Set session data
        req.session.user = { id: user._id, username: user.username, email: user.email };


        // Explicitly save session to ensure cookie is generated
        req.session.save((err) => {
            if (err) {
                console.error("Session save error:", err);
                return res.status(500).json({ error: "Session error" });
            }


            console.log("Session saved successfully");
            console.log("Session ID after login:", req.sessionID);
            console.log("Session data:", req.session.user);


            res.json({
                message: "Logged in successfully",
                user: req.session.user,
                sessionId: req.sessionID
            });
        });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ error: "Server error" });
    }
};


exports.profile = (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    res.json({ user: req.session.user });
};


exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error("Session destroy error:", err);
            return res.status(500).json({ error: "Logout failed" });
        }
        res.clearCookie('connect.sid');
        res.json({ message: "Logged out successfully" });
    });
};