const controller = require('../controllers/intruderPhotoController');
const userIsAuthenticatedMiddleware = require('../middlewares/authMiddleware');
const upload = require('../middlewares/fileUploadMiddleware');
const express = require('express');
const photoRouter = express.Router();

photoRouter.post('/',
    userIsAuthenticatedMiddleware,
    upload.single('photo'), controller.uploadIntruderPhoto);
photoRouter.get('/:deviceId',
    userIsAuthenticatedMiddleware,
    controller.getIntruderPhotosByDeviceId);
photoRouter.delete('/:id',
    userIsAuthenticatedMiddleware,
    controller.deleteIntruderPhoto);

module.exports = photoRouter;
