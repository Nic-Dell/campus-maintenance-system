const crypto = require('node:crypto');

function createToken() {
  return crypto.randomBytes(32).toString('hex');
}

function verifyToken(req, res, next) {
  const expected = req.session && req.session.csrfToken;
  const submitted = req.body && req.body._csrf;
  if (typeof expected !== 'string' || typeof submitted !== 'string') {
    return res.status(403).render('error', {
      title: 'Request could not be verified',
      message: 'Reload the page and try again.'
    });
  }

  const expectedBuffer = Buffer.from(expected);
  const submittedBuffer = Buffer.from(submitted);
  if (
    expectedBuffer.length !== submittedBuffer.length ||
    !crypto.timingSafeEqual(expectedBuffer, submittedBuffer)
  ) {
    return res.status(403).render('error', {
      title: 'Request could not be verified',
      message: 'Reload the page and try again.'
    });
  }
  return next();
}

module.exports = { createToken, verifyToken };
