require('dotenv').config();

const app = require('./app');
const db = require('./config/db');

const port = Number(process.env.PORT) || 3000;

db.ready.then(() => {
  app.listen(port, () => {
    console.log(`Campus Maintenance System running on http://localhost:${port}`);
  });
}).catch((err) => {
  console.error('Unable to initialize the database:', err);
  process.exitCode = 1;
});
