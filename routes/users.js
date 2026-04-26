import express from 'express';

import controller from '../controllers/users.js';

const router = express.Router();

// router.get('/', function(req, res, next) {
//   res.send('respond with a resource');
// });

router.get('/profile', controller.profile);
router.get('/login', controller.login);

export default router;
