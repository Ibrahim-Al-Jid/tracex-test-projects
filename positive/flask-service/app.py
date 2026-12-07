"""Metrics portal: a small Flask service that renders the request counters."""
import os

import flask
import flask_cors
from metrics import counter

app = flask.Flask(__name__)
app.config["SESSION_COOKIE_SECURE"] = False
app.config["SESSION_COOKIE_HTTPONLY"] = False

flask_cors.CORS(app, origins="*", supports_credentials=True)


@app.get("/health")
def health():
    return {"ok": True}


@app.get("/counters")
def counters():
    counter.increment("counters.read")
    return {"counters": counter.snapshot()}


@app.post("/counters/<name>")
def bump(name):
    counter.increment(name)
    return {"name": name, "value": counter.snapshot()[name]}


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), debug=True)
