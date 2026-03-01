const mongoose = require('mongoose');

const userDataSchema = new mongoose.Schema({
    portfolioImage: {
        type: String,
        required: false
    },
    aboutMe: {
        type: String,
        required: false
    },
    heroTitle: {
        type: String,
        required: false
    },
    heroDescription: {
        type: String,
        required: false
    },
    email: { type: String, required: false },
    phone: { type: String, required: false },
    linkedIn: { type: String, required: false },
    github: { type: String, required: false }
});

const UserData = mongoose.model('UserData', userDataSchema);

module.exports = UserData;