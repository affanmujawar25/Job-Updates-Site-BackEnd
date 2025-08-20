const Job = require('../models/jobModel');
const multer = require('multer');
const path = require('path');

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage }).single('companyLogo');

exports.getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.getAll();
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getJobById = async (req, res) => {
    try {
        const job = await Job.getById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }
        res.json(job);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createJob = async (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: 'File upload error' });
        }

        try {
            const companyLogo = req.file ? `/uploads/${req.file.filename}` : null;
            const job = {
                title: req.body.title,
                companyName: req.body.companyName,
                companyLogo: companyLogo,
                description: req.body.description,
                experience: req.body.experience,
                applyURL: req.body.applyURL
            };

            await Job.create(job);
            res.status(201).json({ message: 'Job created successfully' });
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    });
};

exports.updateJob = async (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: 'File upload error' });
        }

        try {
            const companyLogo = req.file ? `/uploads/${req.file.filename}` : req.body.existingLogo;
            const job = {
                title: req.body.title,
                companyName: req.body.companyName,
                companyLogo: companyLogo,
                description: req.body.description,
                experience: req.body.experience,
                applyURL: req.body.applyURL
            };

            await Job.update(req.params.id, job);
            res.json({ message: 'Job updated successfully' });
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    });
};

exports.deleteJob = async (req, res) => {
    try {
        await Job.delete(req.params.id);
        res.json({ message: 'Job deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};