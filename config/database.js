const sql = require('mssql');

const dbConfig = {
    server: '(localdb)\\mssqllocaldb',
    database: 'SecureSeatDb',
    options: {
        trustedConnection: true,
        enableArithAbort: true,
        trustServerCertificate: true
    }
};

const poolPromise = new sql.ConnectionPool(dbConfig)
  .connect()
  .then(pool => {
    console.log('Connected to database');
    return pool;
  })
  .catch(err => {
    console.log('Database Connection Failed!', err);
    process.exit(1);
  });

module.exports = {
  sql, poolPromise
};