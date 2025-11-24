const path = require('path');
const express = require('express');
const hbs = require('hbs');

const app = express();

// View engine setup
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Routers
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');

// Static folder
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/travel', travelRouter);

module.exports = app;
