const mongoose = require('mongoose');

const intruderPhotoSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  cloudinaryId: {
    type: String,
    required: true
  },
  capturedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('IntruderPhoto', intruderPhotoSchema);
