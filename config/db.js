const sql = require('msnodesqlv8');

const connectionString = 
    'Server=localhost\\SQLEXPRESS;Database=JobPortal;Trusted_Connection=Yes;Driver={ODBC Driver 17 for SQL Server};';

// Simple query function that handles its own connection
module.exports.query = (sqlQuery) => {
    return new Promise((resolve, reject) => {
        sql.open(connectionString, (err, conn) => {
            if (err) {
                console.error('Connection failed:');
                console.error('1. Verify SQL Server (SQLEXPRESS) is running');
                console.error('2. Check SQL Server Configuration Manager');
                console.error('3. Ensure protocols are enabled (Shared Memory, Named Pipes)');
                console.error('Error details:', err);
                return reject(err);
            }

            conn.query(sqlQuery, (err, results) => {
                // Always close the connection
                conn.close();
                
                if (err) {
                    console.error('Query failed:', err);
                    return reject(err);
                }
                
                resolve(results);
            });
        });
    });
};

// Test connection function
module.exports.testConnection = () => {
    return new Promise((resolve) => {
        sql.open(connectionString, (err, conn) => {
            if (err) {
                console.error('\nCONNECTION FAILED:');
                console.error('Technical details:', err);
                return resolve(false);
            }
            
            console.log('Connection successful!');
            conn.close();
            resolve(true);
        });
    });
};