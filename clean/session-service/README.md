# session-service

A small Express account portal that keeps sessions on the server with `express-session`.

    npm ci
    SESSION_SECRET="$(openssl rand -hex 32)" npm start

The session cookie is marked `Secure` and `HttpOnly` and the service trusts the TLS terminator in front of it.
Credentials and the session secret are read from the environment; the image runs as the `node` user.
