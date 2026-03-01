const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    level: {
        type: Number,
        required: false
    }
});

const Skill = mongoose.model('Skill', skillSchema);

module.exports = Skill;