# flask-service

A small Flask service that exposes the request counters used by the status page.

    pip install -r requirements.txt
    gunicorn -b 0.0.0.0:5000 app:app

`pip.conf` names the index the deployment image uses over TLS, the session cookie is marked `Secure`
and `HttpOnly`, and the debugger is off.
