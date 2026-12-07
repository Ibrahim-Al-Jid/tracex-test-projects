# tracex-test-projects

Ten small projects for trying TraceX by hand: five carry a planted weakness, five are written the way a careful
project is written. They are built against tracex `main` at `101841c` (2026-12-07), which runs thirty checks.

Every check in the registry fires in at least one positive project, and no clean project produces a finding.

## The ten

| Directory | Stack | Plants, or must stay clear of |
|---|---|---|
| `positive/session-service` | Express 5, express-session, Dockerfile | WK-001 (cookie without `Secure`), WK-014 (without `HttpOnly`), WK-025 twice (an AWS access key id and a billing key in `config/aws.js`), WK-026 (the image runs as root) |
| `clean/session-service` | same | `secure: true`, `httpOnly: true`, secret and bucket settings from the environment, `USER node` |
| `positive/service-fleet` | four services: Express, Fastify, Koa, NestJS | WK-015 (error handler mounted unconditionally), WK-016 four times (Express `origin: true` with credentials, `@fastify/cors` `origin: true`, `@koa/cors` with credentials and no origin, NestJS `enableCors({ origin: true })`) |
| `clean/service-fleet` | same four | the error handler behind a `NODE_ENV` check, every CORS registration on one console origin |
| `positive/npm-packaging` | Node build tool | WK-003 twice (a `postinstall` script, `"left-pad": "*"`), WK-017 (a `file:` dependency), WK-018 (one lockfile entry resolved over `http://`), WK-019 twice (`strict-ssl=false`, an `http://` registry), WK-002 (lodash 4.17.20) |
| `clean/npm-packaging` | same | no lifecycle scripts, exact versions, a plain in-repo module instead of a `file:` package, `https://` everywhere, lodash 4.18.1 |
| `positive/flask-service` | Flask 3, flask-cors, gunicorn | WK-001 and WK-014 (both cookie flags `False`), WK-015 (`debug=True`), WK-016 (`origins="*"` with credentials), WK-020 twice (`http://` index and a trusted host in `pip.conf`), WK-023 (an editable path requirement), WK-002 (gunicorn 21.2.0) |
| `clean/flask-service` | same | both flags `True`, debug off, an origin allowlist, the index over TLS, registry-only pinned requirements, gunicorn 23.0.0 |
| `positive/django-service` | Django 5.2, django-cors-headers | WK-001, WK-014 and WK-015 (`DEBUG = True`) in `service/settings.py`, WK-016 (`CORS_ALLOW_ALL_ORIGINS` with credentials), WK-021 (a `cmdclass` hook in `setup.py`), WK-018 (a leftover `poetry.lock` with a package from an `http://` URL), WK-022 (an unpinned `pytest`) |
| `clean/django-service` | same | `DEBUG = False`, both cookie flags `True`, an origin allowlist, no `cmdclass`, an all-`https` lock, pinned dev requirements |

Every project has a lockfile, so the dependency check runs on all ten instead of being skipped. The clean lockfiles
match no advisory in the pinned snapshot.

## Installing and running one

Node projects: `npm ci` and then `npm start` in the project directory. In `service-fleet` that is per service, and
`services/admin-nestjs` also needs `npm run build`.

Python projects: `pip install -r requirements.txt` and then the command in the project's README. Both Django and
Flask projects need their secret from the environment (`SESSION_SECRET`, `DJANGO_SECRET_KEY`), and the Django
project's `ALLOWED_HOSTS` names the production host, so a local check sends that name.

## Using them with TraceX

Upload one project as a ZIP, with `package.json`, `requirements.txt` or `manage.py` at the top of the archive, and
review that. One upload is one snapshot: pointing the GitHub intake at the whole repository puts the positives and
the cleans into a single review.

## Last verified

Run on 2026-12-07 through the engine's own analysers on tracex `main` at `101841c`: the planner and applicability
rules from `backend/src/tracex/intelligence/tools`, `analyzer-runtime/checks/internal_checks.py`, Semgrep 1.187.0
with the engine's rule files, Gitleaks 8.30.1 with the engine's `gitleaks.toml`, Trivy 0.77.0 with the engine's
`.trivyignore`, and OSV-Scanner 2.7.1 offline against the pinned snapshot. The web stack itself was not started for
this run, so the results below are what the analysers returned, not what a report page rendered.

| Project | Findings |
|---|---|
| `positive/session-service` | WK-001, WK-014, WK-025 x2, WK-026 |
| `positive/service-fleet` | WK-015, WK-016 x4 |
| `positive/npm-packaging` | WK-002 x4, WK-003 x2, WK-017, WK-018, WK-019 x2 |
| `positive/flask-service` | WK-001, WK-002 x2, WK-014, WK-015, WK-016, WK-020 x2, WK-023 |
| `positive/django-service` | WK-001, WK-014, WK-015, WK-016, WK-018, WK-021, WK-022 |
| `clean/*` (all five) | none |

Advisory matches are dated to the pinned snapshot (3779 npm packages and 1727 PyPI packages, refreshed 2026-12-07)
and are not proof of exploitability. A clean result means no match in that snapshot, not that no advisory exists.
