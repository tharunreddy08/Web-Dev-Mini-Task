const express = require("express") /* import express going to use express*/
const bodyParser = require("body-parser"); /* fetch unstucture to struvture chenged*/
const cors = require("cors"); /* handle apis*/
const mongoose = require("mongoose"); /*libraies*/
const app = express();
app.use(cors());/*use in app*/
app.use(bodyParser.json()); /*json is a key values */

require('dotenv').config();
const mongoURI = process.env.MONGO_URL;

console.log("Attempting to connect to MongoDB..");
if(!mongoURI){
    console.error("MONGO_URL is not defined in .env file");
    process.exit(1);
}


mongoose.connect(mongoURI)
     .then(() => console.log("MongoDB Connected Successfully"))
     .catch(err => {
        console.error("MongoDB Connection Error:");
        console.error(err);
        console.error("Connection string used (hiding credential):",
            mongoURI.replace(/:\/\/([^:]+):([^@]+)@/, "://****:****@"));
     });

const studentSchema = new mongoose.Schema({ 
    name: {
        type: String,
        required: true,
        trim: true
    },
    department: {
        type: String,
        required: true,
        trim: true
    },
    marks: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    }
}, {
    timestamps: true 
});

/* group of db is cluster \\ grp of document is collection*/ 

const Student = mongoose.model("Student", studentSchema);


// POST endpoint to add a new student
app.post("/api/students", async (req, res) => {
    try {
        console.log("Received student data:", JSON.stringify(req.body, null, 2));
        
        const { name, department, marks } = req.body;
        
        // Validation
        if (!name || !department || marks === undefined || marks === null) {
            return res.status(400).json({ 
                message: "All fields are required: name, department, marks" 
            });
        }
        
        if (marks < 0 || marks > 100) {
            return res.status(400).json({ 
                message: "Marks must be between 0 and 100" 
            });
        }
        
        const newStudent = new Student({
            name,
            department,
            marks: Number(marks)
        });
        
        const savedStudent = await newStudent.save();
        
        console.log("Student saved successfully with ID:", savedStudent._id);
        
        res.status(201).json({
            message: "Student Added Successfully",
            data: savedStudent
        });
    } catch (error) {
        console.error("Error saving student:", error);
        res.status(500).json({ 
            message: "Failed To Add Student", 
            error: error.message 
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT,() => {
    console.log("Server running on port ${PORT}");
});


