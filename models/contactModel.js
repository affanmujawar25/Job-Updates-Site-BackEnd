const db = require('../config/db');

const Contact = {
    create: async (contact) => {
        const result = await db.query(
            `INSERT INTO ContactQueries (Name, Email, Subject, Message) 
             VALUES ('${contact.name}', '${contact.email}', '${contact.subject}', '${contact.message}')`
        );
        return result;
    },

    getAll: async () => {
        const contacts = await db.query('SELECT * FROM ContactQueries ORDER BY SubmissionDate DESC');
        return contacts;
    }
};

module.exports = Contact;