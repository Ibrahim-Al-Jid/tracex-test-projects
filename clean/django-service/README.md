# django-service

The internal dashboard: a Django project under `service/` with one app, `dashboard/`.

    DJANGO_SECRET_KEY=... pip install -r requirements.txt
    DJANGO_SECRET_KEY=... python manage.py migrate
    DJANGO_SECRET_KEY=... python manage.py runserver

`ALLOWED_HOSTS` lists the production host, so a local check sends that name:

    curl -H 'Host: dashboard.internal.example' http://127.0.0.1:8000/health

The service is packaged as a wheel for the deploy image. `poetry.lock` is left over from before the
move to pip and is kept for the record.
