# npm-packaging

A small bundler that builds the marketing site's page manifest.

    npm ci
    npm run build

`local-utils` is a package kept inside the repository and linked with a `file:` spec, and the
project keeps its registry settings in `.npmrc` so builds use the same registry everywhere.
