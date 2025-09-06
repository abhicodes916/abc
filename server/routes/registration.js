import express from 'express';
import Registration from '../models/Registration.js';
import cloudinary from '../config/cloudinary.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Get all registrations (admin route)
router.get('/', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new registration
router.post('/', upload.single('portfolioFile'), async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      studentId,
      year,
      branch,
      club,
      experience,
      motivation
    } = req.body;

    // Validate required fields
    if (!fullName || !email || !phone || !studentId || !year || !branch || !club || !motivation) {
      return res.status(400).json({ error: 'All required fields must be filled' });
    }

    let portfolioFile = null;
    let portfolioFileType = null;

    // Handle file upload for dance, drama, and music clubs
    if ((club === 'dance' || club === 'drama' || club === 'music') && req.file) {
      try {
        // Determine file type
        const isAudio = req.file.mimetype.startsWith('audio/');
        portfolioFileType = isAudio ? 'audio' : 'video';

        // Upload to Cloudinary
        const uploadResult = await new Promise((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            {
              resource_type: isAudio ? 'auto' : 'video',
              folder: `cultural-synod/${club}`,
              public_id: `${studentId}_${Date.now()}`,
              format: isAudio ? 'mp3' : 'mp4'
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          uploadStream.end(req.file.buffer);
        });

        portfolioFile = uploadResult.secure_url;
      } catch (uploadError) {
        return res.status(500).json({ error: 'File upload failed: ' + uploadError.message });
      }
    }

    // Create registration
    const registration = new Registration({
      fullName,
      email,
      phone,
      studentId,
      year,
      branch,
      club,
      experience,
      motivation,
      portfolioFile,
      portfolioFileType
    });

    await registration.save();

    res.status(201).json({
      message: 'Registration submitted successfully!',
      registration: {
        id: registration._id,
        fullName: registration.fullName,
        email: registration.email,
        club: registration.club,
        status: registration.status
      }
    });

  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({ error: `${field} already exists` });
    }
    res.status(500).json({ error: error.message });
  }
});

// Get registration by ID
router.get('/:id', async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }
    res.json(registration);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update registration status (admin route)
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const registration = await Registration.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    res.json(registration);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;