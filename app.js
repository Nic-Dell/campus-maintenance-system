require('dotenv').config();

const crypto = require('crypto');
const express = require('express');
const session = require('express-session');
const path = require('path');
const csrf = require('./middleware/csrf');
const db = require('./config/db');
const mysql = require('mysql2/promise');
const mysqlConfig = require('./config/mysql').getMysqlConfig();

const MySQLStore = require('express-mysql-session')(session);

const app = express();
const sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(48).toString('hex');

if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET must be set in production.');
}
if (!process.env.SESSION_SECRET) {
  console.warn('SESSION_SECRET is not set; sessions will not survive a server restart.');
}
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);

const sessionConnection = db.driver === 'mysql'
  ? mysql.createPool(mysqlConfig)
  : undefined;
const sessionStore = sessionConnection
  ? new MySQLStore({
    createDatabaseTable: false,
    clearExpired: true,
    expiration: 8 * 60 * 60 * 1000
  }, sessionConnection)
  : undefined;

app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  store: sessionStore,
  name: 'campus.sid',
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 1000 * 60 * 60 * 8
  }
}));
app.locals.ready = sessionStore
  ? Promise.all([db.ready, sessionStore.onReady()])
  : db.ready;

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.notice = req.session.notice || null;
  if (!req.session.csrfToken) req.session.csrfToken = csrf.createToken();
  res.locals.csrfToken = req.session.csrfToken;
  res.locals.currentPage = req.path === '/requests/new'
    ? 'new-request'
    : req.path === '/profile' ? 'profile'
      : req.path === '/admin/users' ? 'admin-users'
      : req.path === '/technician/performance' ? 'technician-performance' : '';
  delete req.session.notice;
  if (req.method === 'POST' && !req.is('multipart/form-data')) {
    return csrf.verifyToken(req, res, next);
  }
  next();
});

app.use('/', require('./routes/auth'));
app.use('/', require('./routes/profile'));
app.use('/', require('./routes/admin'));
app.use('/', require('./routes/maintenance'));
app.use('/', require('./routes/technicianPerformance'));
app.get('/health', async (req, res, next) => {
  try {
    await db.ready;
    await db.get('SELECT 1 AS ok');
    return res.json({ status: 'ok' });
  } catch (err) {
    return next(err);
  }
});
app.get('/', (req, res) => res.redirect(req.session.user ? '/dashboard' : '/login'));

app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page not found',
    message: 'We could not find that page.'
  });
});

app.use((err, req, res, next) => {
  console.error('Request failed:', err);
  if (res.headersSent) return next(err);
  res.status(500).render('error', {
    title: 'Something went wrong',
    message: 'The request could not be completed. Please try again.'
  });
});

module.exports = app;
