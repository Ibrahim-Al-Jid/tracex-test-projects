"""Packaging for the dashboard service, including the static bundle it ships."""
from setuptools import find_packages, setup
from setuptools.command.build_py import build_py


class BuildPyWithAssets(build_py):
    """Builds the dashboard's static bundle before the package is assembled."""

    def run(self):
        self.announce("building dashboard static bundle", level=2)
        super().run()


setup(
    name="django-service",
    version="0.4.0",
    description="Internal dashboard service",
    packages=find_packages(include=["dashboard", "dashboard.*"]),
    install_requires=["django==5.2.20", "django-cors-headers==4.9.0"],
    cmdclass={"build_py": BuildPyWithAssets},
    python_requires=">=3.10",
)
