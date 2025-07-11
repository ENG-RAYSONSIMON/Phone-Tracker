const IntruderPhoto = require('../models/IntruderPhoto');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

// POST: Upload intruder image from memory buffer
exports.uploadIntruderPhoto = async (req, res) => {
  try {
    const { deviceId } = req.body;

    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ message: 'No photo provided' });
    }

    const streamUpload = () => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'intruder_photos' },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });
    };

    const result = await streamUpload();

    const photo = new IntruderPhoto({
      deviceId,
      imageUrl: result.secure_url,
      cloudinaryId: result.public_id,
    });

    await photo.save();
    res.status(201).json(photo);
  } catch (error) {
    console.error('Upload Error:', error);
    res.status(500).json({ message: 'Error uploading photo' });
  }
};

// GET: Retrieve all images for a device
exports.getIntruderPhotosByDeviceId = async (req, res) => {
  try {
    const { deviceId } = req.params;
    const photos = await IntruderPhoto.find({ deviceId }).sort({ capturedAt: -1 });

    if (!photos.length) {
      return res.status(404).json({ message: 'No photos found for this device' });
    }

    res.json(photos);
  } catch (error) {
    console.error('Get Error:', error);
    res.status(500).json({ message: 'Error fetching photos' });
  }
};

// DELETE: Remove a photo from DB and Cloudinary
exports.deleteIntruderPhoto = async (req, res) => {
  try {
    const { id } = req.params;
    const photo = await IntruderPhoto.findById(id);
    if (!photo) {
      return res.status(404).json({ message: 'Photo not found' });
    }

    await cloudinary.uploader.destroy(photo.cloudinaryId);
    await IntruderPhoto.findByIdAndDelete(id);

    res.json({ message: 'Photo deleted successfully' });
  } catch (error) {
    console.error('Delete Error:', error);
    res.status(500).json({ message: 'Error deleting photo' });
  }
};