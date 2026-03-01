const Skill = require('../model/skills');
// create skill
const createSkill = async (req, res) => {
    const { name, level } = req.body;
    try {
        const skill = new Skill({ name, level });
        await skill.save();
        res.status(201).json({ message: 'Skill created successfully', skill });
    } catch (error) {
        res.status(500).json({ message: 'Error creating skill', error });
    }
}
// delete skill by id
const deleteSkillById = async (req, res) => {
    const { id } = req.params;
    console.log('Deleting skill with id:', id);
    try {
        const skill = await Skill.findByIdAndDelete(id);
        if (!skill) {
            return res.status(404).json({ message: 'Skill not found' });
        }
        res.status(200).json({ message: 'Skill deleted successfully', skill });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting skill', error });
    }
}
// get all skills
const getAllSkills = async (req, res) => {
    try {
        const skills = await Skill.find();
        res.status(200).json(skills);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching skills', error });
    }
}

module.exports = {
    createSkill,
    deleteSkillById,
    getAllSkills
}
