const { testConnection, query } = require('./config/db');

async function test() {
    // Test basic connection first
    const isConnected = await testConnection();
    if (!isConnected) return;

    // Test actual query
    try {
        const result = await query('SELECT name FROM sys.tables');
        console.log('Database tables:', result);
    } catch (err) {
        console.error('Query failed:', err);
    }
}

test();