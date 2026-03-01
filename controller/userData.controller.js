const UserData = require('../model/userData');
const getUserData = async (req, res) => {
  try {
    const userData = await UserData.findOne();
    if (!userData) {
      return res.status(200).json({});
    }
    res.status(200).json(userData);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user data', error });
  }
}

const createTheUserData = async (req, res) => {
  const { portfolioImage, aboutMe, heroTitle, heroDescription } = req.body;
  try {
    const userData = new UserData({
      portfolioImage,
      aboutMe,
      heroTitle,
      heroDescription
    });
    await userData.save();
    res.status(201).json({ message: 'User data created successfully', userData });
  } catch (error) {
    res.status(500).json({ message: 'Error creating user data', error });
  }
}
// changePortfolioImage
const changePortfolioImage = async (req, res) => {
  const { portfolioImage } = req.body;
  try {
    const userData = await UserData.findOneAndUpdate({}, { portfolioImage }, { new: true, upsert: true });
    res.status(200).json({ message: 'Portfolio image updated successfully', userData });
  } catch (error) {
    res.status(500).json({ message: 'Error updating portfolio image', error });
  }
}
// changeAboutMe
const changeAboutMe = async (req, res) => {
  const { aboutMe } = req.body;
  try {
    const userData = await UserData.findOneAndUpdate({}, { aboutMe }, { new: true, upsert: true });
    res.status(200).json({ message: 'About me updated successfully', userData });
  } catch (error) {
    res.status(500).json({ message: 'Error updating about me', error });
  }
}
// changeHeroTitle
const changeHeroTitle = async (req, res) => {
  const { heroTitle } = req.body;
  try {
    const userData = await UserData.findOneAndUpdate({}, { heroTitle }, { new: true, upsert: true });
    res.status(200).json({ message: 'Hero title updated successfully', userData });
  } catch (error) {
    res.status(500).json({ message: 'Error updating hero title', error });
  }
}
// changeHeroDescription
const changeHeroDescription = async (req, res) => {
  const { heroDescription } = req.body;
  try {
    const userData = await UserData.findOneAndUpdate({}, { heroDescription }, { new: true, upsert: true });
    res.status(200).json({ message: 'Hero description updated successfully', userData });
  } catch (error) {
    res.status(500).json({ message: 'Error updating hero description', error });
  }
}
// updateContacts
const updateContacts = async (req, res) => {
  const { email, phone, linkedIn, github } = req.body;
  try {
    const userData = await UserData.findOneAndUpdate({}, { email, phone, linkedIn, github }, { new: true, upsert: true });
    res.status(200).json({ message: 'Contacts updated successfully', userData });
  } catch (error) {
    res.status(500).json({ message: 'Error updating contacts', error });
  }
}
// updateEntireUserData
const updateEntireUserData = async (req, res) => {
  const updateData = req.body;
  try {
    const userData = await UserData.findOneAndUpdate({}, updateData, { new: true, upsert: true });
    res.status(200).json({ message: 'User data updated successfully', userData });
  } catch (error) {
    res.status(500).json({ message: 'Error updating user data', error });
  }
}

module.exports = {
  changePortfolioImage,
  changeAboutMe,
  changeHeroTitle,
  changeHeroDescription,
  getUserData,
  createTheUserData,
  updateContacts,
  updateEntireUserData
};