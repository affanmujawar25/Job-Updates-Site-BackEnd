const db = require('../config/db');

const Job = {
    getAll: async () => {
        const jobs = await db.query('SELECT * FROM Jobs ORDER BY PostedDate DESC');
        return jobs;
    },

    getById: async (id) => {
        const job = await db.query(`SELECT * FROM Jobs WHERE JobID = ${id}`);
        return job[0];
    },

    create: async (job) => {
        const result = await db.query(
            `INSERT INTO Jobs (Title, CompanyName, CompanyLogo, Description, Experience, ApplyURL) 
             VALUES ('${job.title}', '${job.companyName}', '${job.companyLogo}', '${job.description}', '${job.experience}', '${job.applyURL}')`
        );
        return result;
    },

    update: async (id, job) => {
        const result = await db.query(
            `UPDATE Jobs SET 
             Title = '${job.title}', 
             CompanyName = '${job.companyName}', 
             CompanyLogo = '${job.companyLogo}', 
             Description = '${job.description}', 
             Experience = '${job.experience}', 
             ApplyURL = '${job.applyURL}'
             WHERE JobID = ${id}`
        );
        return result;
    },

    delete: async (id) => {
        const result = await db.query(`DELETE FROM Jobs WHERE JobID = ${id}`);
        return result;
    }
};

module.exports = Job;