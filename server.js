require('dotenv').config();

const app = require('./app');

const port = Number(process.env.PORT) || 3000;

app.locals.ready.then(() => {
  app.listen(port, '0.0.0.0', () => {
    console.log(`Campus Maintenance System listening on port ${port}`);
  });
}).catch((err) => {
  console.error('Unable to initialize the application:', err);
  process.exitCode = 1;
});
