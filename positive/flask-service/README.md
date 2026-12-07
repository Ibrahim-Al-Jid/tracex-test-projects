# flask-service

A small Flask service that exposes the request counters used by the status page.

    pip install -r requirements.txt
    python app.py

`pip.conf` holds the index the deployment image uses (`PIP_CONFIG_FILE=/app/pip.conf`), and
`vendor/metrics` is the counter package that is installed from the checkout.
