"""Packaging for the dashboard service."""
from setuptools import find_packages, setup

setup(
    name="django-service",
    version="0.4.0",
    description="Internal dashboard service",
    packages=find_packages(include=["dashboard", "dashboard.*"]),
    install_requires=["django==5.2.20", "django-cors-headers==4.9.0"],
    python_requires=">=3.10",
)
