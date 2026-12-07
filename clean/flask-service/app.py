"""Metrics portal: a small Flask service that renders the request counters."""
import os

import flask
import flask_cors

app = flask.Flask(__name__)
app.config["SESSION_COOKIE_SECURE"] = True
app.config["SESSION_COOKIE_HTTPONLY"] = True

flask_cors.CORS(app, origins=["https://status.metrics.example"], supports_credentials=True)

_counts = {}


@app.get("/health")
def health():
    return {"ok": True}


@app.get("/counters")
def counters():
    return {"counters": dict(_counts)}


@app.post("/counters/<name>")
def bump(name):
    _counts[name] = _counts.get(name, 0) + 1
    return {"name": name, "value": _counts[name]}


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), debug=False)
