const express = require('express');
const skillController = require('../controllers/skillController');
const validateSkill = require('../middleware/validateSkill');

const router = express.Router();

router.get('/', skillController.getAllSkills);
router.get('/:id', skillController.getSkillById);
router.post('/', validateSkill, skillController.createSkill);
router.put('/:id', validateSkill, skillController.updateSkill);
router.delete('/:id', skillController.deleteSkill);

module.exports = router;
