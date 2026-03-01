// skills route
const express = require('express');
const router = express.Router();
const skillsController = require('../controller/skills.controller');

router.post('/create', skillsController.createSkill);
router.delete('/delete/:id', skillsController.deleteSkillById);
router.get('/', skillsController.getAllSkills);

module.exports = router;