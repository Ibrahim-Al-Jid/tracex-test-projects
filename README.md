# tracex-test-projects

Ten small Express apps for trying TraceX by hand. There are five projects, each in two versions:

- `positive/<name>`: the application with one planted weakness (or two, listed below).
- `clean/<name>`: the same application written without it. It is not the bad line commented out: the clean twin uses the safe setting, pinned registry versions and no risky install settings.

The five projects together cover all nine checks the engine has today, plus the lockfile and dependency path. Nothing here runs anything when installed, holds a real secret, or contains malware. Every project installs with `npm ci` and loads.

## The five projects

| Project | Positive version triggers | What the clean twin proves |
|---|---|---|
| `session-portal` | WK-001 session cookie without `Secure` (`secure: false`), WK-014 session cookie without `HttpOnly` (`httpOnly: false`) | The same `session(...)` call with `secure: true` and `httpOnly: true` produces nothing |
| `dev-console` | WK-015 development error handler always on (`app.use(errorhandler())`), WK-016 permissive CORS with credentials (`origin: true, credentials: true`) | The error handler inside an `if (NODE_ENV === 'development')` block and a fixed origin allow-list with credentials produce nothing |
| `legacy-inventory` | WK-002 known-vulnerable dependency (`lodash` pinned at 4.17.20, 4 advisories matched in the offline snapshot) | The same app on a patched `lodash` (4.18.1) matches no advisory |
| `build-pipeline` | WK-003 risky npm settings (a `postinstall` script, and the unpinned range `"dayjs": "*"`), WK-017 non-registry dependency (`"local-utils": "file:./packages/local-utils"`) | Exact registry versions, no install scripts and a plain relative module instead of a `file:` dependency produce nothing |
| `registry-settings` | WK-018 lockfile without TLS (one `resolved` entry on `http://`), WK-019 npm config weakening TLS (`.npmrc` with `strict-ssl=false` and an `http://` registry) | A lockfile that resolves only over `https://` and an `.npmrc` with an `https://` registry produce nothing |

Every project has a `package-lock.json`, so the dependency scan (WK-002) runs on all ten. In the clean versions it finds nothing.

The `postinstall` script in `positive/build-pipeline` only prints a line. The vulnerable `lodash` version is a normal library with published advisories; it does not run anything on install.

## How to use

1. Upload as an archive. Zip one project folder, for example `positive/session-portal`, so that `package.json` sits at the top of the archive, and upload it as a new review.
2. Or use the GitHub intake. Point it at this repository (it is private, so the GitHub App must be installed on it). The intake reads the whole repository, so both folders are scanned together. To review one project alone, zip it as above.
3. Compare each positive review with its clean twin. The positive review should list exactly the weakness ids in the table. The clean review should list none.

## Last verified

Run through the real review pipeline (analyzer sandbox, Semgrep 1.187.0, OSV-Scanner 2.7.1 with the pinned advisory snapshot, internal checks) on tracex `main` at commit `f857424a`, each project uploaded as a zip:

| Project | Positive | Clean |
|---|---|---|
| `session-portal` | WK-001, WK-014 | no findings |
| `dev-console` | WK-015, WK-016 | no findings |
| `legacy-inventory` | WK-002 x4 (lodash 4.17.20) | no findings |
| `build-pipeline` | WK-003 x2, WK-017 | no findings |
| `registry-settings` | WK-018, WK-019 x2 | no findings |

Findings are `needs_review` in the report; a match is not proof of exploitability. A clean result means no match in the snapshot taken on 2026-12-04, not that no advisory exists.
