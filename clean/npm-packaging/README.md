# npm-packaging

A small bundler that builds the marketing site's page manifest.

    npm ci
    npm run build

Dependencies are exact registry versions with no install-time scripts, `.npmrc` pins the public
registry over TLS, and the slug helpers are a plain module inside the repository rather than a package.
