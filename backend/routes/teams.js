const router = require('express').Router();
const {authMiddleware} = require('../middlewares/authMiddleware');
const {listTeams, createTeam, assignEmployee} = require('../controllers/teamController');

router.use(authMiddleware);

router.get('/', listTeams);
router.post('/', createTeam);
router.post('./:teamId/asign', assignEmployee);

module.exports = router;