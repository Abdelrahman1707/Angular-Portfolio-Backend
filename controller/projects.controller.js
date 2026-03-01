const Project = require('../model/projects');

// create project
const createProject = async (req, res) => {
    const { title, description, technologies, imageURL } = req.body;
    try {
        const project = new Project({ title, description, technologies, imageURL });
        await project.save();
        res.status(201).json({ message: 'Project created successfully', project });
    } catch (error) {
        res.status(500).json({ message: 'Error creating project', error });
    }
}
// get all projects
const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find();
        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching projects', error });
    }
}
// get project by id
const getProjectById = async (req, res) => {
    const { id } = req.params;
    try {
        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching project', error });
    }
}
// update project by id
const updateProjectById = async (req, res) => {
    const { id } = req.params;
    const { title, description, technologies, imageURL } = req.body;
    try {
        const project = await Project.findByIdAndUpdate(id, { title, description, technologies, imageURL }, { new: true });
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        res.status(200).json({ message: 'Project updated successfully', project });
    } catch (error) {
        res.status(500).json({ message: 'Error updating project', error });
    }
}
// delete project by id
const deleteProjectById = async (req, res) => {
    const { id } = req.params;
    try {
        const project = await Project.findByIdAndDelete(id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        res.status(200).json({ message: 'Project deleted successfully', project });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting project', error });
    }
}


module.exports = {
    createProject,
    getAllProjects,
    getProjectById,
    updateProjectById,
    deleteProjectById
};