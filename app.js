import createError from 'http-errors';
import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import 'dotenv/config';

// import indexRoutes from './routes/index.js';
// import usersRoutes from './routes/users.js';

import errorHandler from './middlewares/errorHandler.js';
import router from "./routes/index.js";


const app = express();


app.set('views', path.join(process.cwd(), 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(process.cwd(), 'public')));

// app.use('/', indexRoutes);
// app.use('/users', usersRoutes);

app.use(router);


app.use(errorHandler.notFound);
app.use(errorHandler.errors);


app.use(function(req, res, next) {
  next(createError(404));
});


app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

export default app;
