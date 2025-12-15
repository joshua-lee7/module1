// app.js
const path = require('path');
const express = require('express');
const hbs = require('hbs');

const app = express();
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));
app.use(express.static(path.join(__dirname, 'public')));

const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');
app.use('/', indexRouter);
app.use('/travel', travelRouter);

module.exports = app;
