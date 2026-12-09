# UniFix architecture

```mermaid
flowchart LR
  Browser[Browser] --> App[Express app]
  App --> Routes[Routes and middleware]
  Routes --> Controllers[Controllers]
  Controllers --> Models[Models]
  Models --> MySQL[(MySQL / MariaDB)]
  App --> Views[EJS views]
  Views --> Browser
  Controllers --> ImageRoutes[Authenticated image routes]
  ImageRoutes --> ObjectStore[(Private S3-compatible object storage)]
  App --> SessionStore[MySQL session store]
  SessionStore --> MySQL
```

The browser sends requests to `app.js`, which configures Express, sessions, CSRF checks, static files, and error handling. `routes/` maps URLs and roles to controllers; `middleware/` contains reusable authorization, upload, and CSRF behavior. `controllers/` validates requests and coordinates workflows. `models/` performs parameterized SQL through `config/db.js`. EJS templates in `views/` render pages and layouts. The MySQL connection and environment handling are in `config/`; private image files use local storage for development and the S3-compatible storage adapter for deployment. `server.js` waits for database initialization and binds to Render's `PORT`.

The production image bucket must remain private. Browsers retrieve images through authenticated application routes, not public object URLs.
