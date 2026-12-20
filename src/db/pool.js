// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { Pool } = require('pg');
const env = require('../config/env');

const pool = new Pool({ connectionString: env.databaseUrl });

module.exports = pool;
