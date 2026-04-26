import express from 'express';

import usersRouter from './users.js';
import postsRouter from './posts.js';

const router = express.Router();

router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.use('/users', usersRouter);
router.use('/posts', postsRouter);

export default router;
