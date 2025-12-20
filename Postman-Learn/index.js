const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');


dotenv.config();


const app = express();
app.use(express.json());


const PORT = process.env.PORT || 8000;


// Routes
app.use('/api', authRoutes);


// DB connection and server start
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch((err) => console.log('DB Error:', err));


const express = require('express');
const app = express();
const authRoutes = require('./routes/authRoutes');

app.use('/auth', authRoutes);

app.listen(8000, () => {
  console.log('Server is running on port 8000');
});
