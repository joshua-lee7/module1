const path = require('path');
const express = require('express');
const hbs = require('hbs');

const app = express();

// Views under app_server/views
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Routers under app_server/routes
const indexRouter  = require('./app_server/routes/index');
const travlrRouter = require('./app_server/routes/travlr');

app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);
app.use('/travel', travlrRouter);

module.exports = app;
