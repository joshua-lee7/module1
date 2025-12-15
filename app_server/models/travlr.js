// app_server/models/travlr.js
const mongoose = require('./db'); // ← brings in the mongoose instance from db.js

const tripSchema = new mongoose.Schema(
  {
    code: String,
    name: String,
    length: String,      // e.g., "4 nights / 5 days"
    start: Date,         // e.g., "2021-02-14T08:00:00Z"
    resort: String,      // e.g., "Emerald Bay, 3 stars"
    perPerson: String,   // e.g., "799.00"
    image: String,       // e.g., "reef1.jpg"
    description: String  // HTML paragraph allowed
  },
  { collection: 'trips' }
);

module.exports = mongoose.model('Trip', tripSchema);
