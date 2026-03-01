// userData route
const express = require('express');
const router = express.Router();
const userDataController = require('../controller/userData.controller');
router.post('/createAll', userDataController.createTheUserData);
router.post('/create', userDataController.changePortfolioImage);
router.post('/aboutMe', userDataController.changeAboutMe);
router.post('/heroTitle', userDataController.changeHeroTitle);
router.post('/heroDescription', userDataController.changeHeroDescription);
router.post('/contacts', userDataController.updateContacts);
router.post('/updateAll', userDataController.updateEntireUserData);
router.get('/', userDataController.getUserData);
module.exports = router;