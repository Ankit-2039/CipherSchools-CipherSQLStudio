const dotenv = require('dotenv');
dotenv.config();

const { exec } = require('child_process');
const { Pool } = require('pg');

const pool = new Pool({
  host:     process.env.PG_HOST,
  port:     Number(process.env.PG_PORT),
  user:     process.env.PG_USER,
  password: String(process.env.PG_PASSWORD),
  database: process.env.PG_DATABASE,
});

// Kill process on port 5432 then restart PostgreSQL service
const resetPostgres = () => {
  return new Promise((resolve) => {
    // Step 1: Find PID on port 5432
    exec('netstat -ano | findstr :5432', (err, stdout) => {
      const lines = stdout.trim().split('\n');
      const pids = new Set();

      // Extract all PIDs from netstat output
      lines.forEach(line => {
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];
        if (pid && !isNaN(pid)) pids.add(pid);
      });

      if (pids.size === 0) {
        console.log('No process found on port 5432');
        resolve();
        return;
      }

      // Step 2: Kill each PID
      const killPromises = [...pids].map(pid => {
        return new Promise((res) => {
          exec(`taskkill /PID ${pid} /F`, (killErr) => {
            if (!killErr) console.log(`Killed PID ${pid}`);
            res();
          });
        });
      });

      Promise.all(killPromises).then(() => {
        // Step 3: Start PostgreSQL service
        exec('net start postgresql-x64-18', (startErr) => {
          if (startErr) {
            console.log('PostgreSQL service start attempted');
          } else {
            console.log('PostgreSQL service started successfully');
          }
          // Wait 3 seconds for service to fully initialize
          setTimeout(resolve, 3000);
        });
      });
    });
  });
};

const connectWithRetry = async (retries = 3, delay = 3000) => {
  await resetPostgres();

  pool.connect((err, client, release) => {
    if (err) {
      console.error('PostgreSQL connection error:', err.message);
      if (retries > 0) {
        console.log(`Retrying in ${delay / 1000}s... (${retries} attempts left)`);
        setTimeout(() => connectWithRetry(retries - 1, delay), delay);
      } else {
        console.error('PostgreSQL failed after all retries');
      }
    } else {
      console.log('PostgreSQL connected successfully');
      release();
    }
  });
};

connectWithRetry();

module.exports = pool;