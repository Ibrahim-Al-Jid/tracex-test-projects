# session-service

A small Express account portal that keeps sessions on the server with `express-session`.

    npm ci
    npm start

`POST /login` with `{"user": "..."}` sets the session, `GET /me` reads it back.

The session cookie is configured in `server.js`, the bucket credentials the upload route
needs are in `config/aws.js`, and the image is built from the `Dockerfile`.
