# Udbhavasutra — Backend

Backend application for **Udbhavasutra**, a family lineage and archive platform.

Built as a **Django modular monolith**, with a focus on correctness, maintainability, and simplicity.

## Tech Stack

- Python 3.15.3
- uv 0.13.15
- Django 6.1.4
- Django REST Framework 3.18.3
- PostgreSQL
- pytest
- Ruff

## Core Responsibilities

- Person creation and management
- Family relationship management
- Duplicate person identification
- Family tree retrieval across generations

## Project Initialization

Create the Django project:

```bash
uv run django-admin startproject config .
```

Verify the project configuration:

```bash
uv run python manage.py check
```

## Development

Install dependencies:

```bash
uv sync
```

Run the development server:

```bash
uv run python manage.py runserver
```

Run tests:

```bash
uv run pytest
```

Run linting:

```bash
uv run ruff check .
```

## Architecture

A single Django application organized into domain-focused modules. No microservices or unnecessary infrastructure.

**Every origin has a story.**
