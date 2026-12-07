# django-service

The internal dashboard: a Django project under `service/` with one app, `dashboard/`.

    pip install -r requirements.txt
    python manage.py migrate
    python manage.py runserver

The service is also packaged (`setup.py`, `pyproject.toml`) because the deploy image installs it as a
wheel; `poetry.lock` is left over from before the move to pip and is kept for the record.
