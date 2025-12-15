// app_server/models/db.js
const mongoose = require('mongoose');

const dbURI = 'mongodb://127.0.0.1:27017/travlr'; // local dev DB name "travlr"

mongoose.connect(dbURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// helpful logs (optional)
mongoose.connection.on('connected', () => console.log(`Mongoose connected to ${dbURI}`));
mongoose.connection.on('error', err => console.log('Mongoose connection error:', err));
mongoose.connection.on('disconnected', () => console.log('Mongoose disconnected'));

module.exports = mongoose; // IMPORTANT: export the mongoose INSTANCE, not the connection
