const express = require('express');
const connectDB = require('./database/connection');
require('dotenv').config()
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
const PORT = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.get('/ping', (req, res) => res.send('pong'));
connectDB();

const adminRoutes = require('./routes/admin.route');
const skillRoutes = require('./routes/skills.route');
const projectRoutes = require('./routes/projects.route');
const userDataRoutes = require('./routes/userData.route');
const messageRoutes = require('./routes/messages.route');
app.use('/admin', adminRoutes);
app.use('/skills', skillRoutes);
app.use('/projects', projectRoutes);
app.use('/userData', userDataRoutes);
app.use('/messages', messageRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

