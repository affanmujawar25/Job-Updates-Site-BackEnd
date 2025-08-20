const Contact = require('../models/contactModel');

exports.createContact = async (req, res) => {
    try {
        const contact = {
            name: req.body.name,
            email: req.body.email,
            subject: req.body.subject,
            message: req.body.message
        };

        await Contact.create(contact);
        res.status(201).json({ message: 'Contact form submitted successfully' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.getAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.getAll();
        res.json(contacts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};