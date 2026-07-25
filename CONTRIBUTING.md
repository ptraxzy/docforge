# Contributing to DocForge

Thanks for improving an open-source tool that helps maintainers keep their documentation useful.

## Before you start

1. Search existing issues and discussions before opening a new one.
2. For larger changes, open an issue first so the approach can be agreed upon.
3. Never commit API keys, tokens, real customer code, or generated documentation from private repositories.

## Local setup

```bash
git clone https://github.com/ptraxzy/docforge.git
cd docforge
npm ci --prefix client
python3 -m venv .venv
. .venv/bin/activate
pip install -r server/requirements.txt
```

Run the available checks before opening a pull request:

```bash
npm run check --prefix client
python3 -m compileall -q server
```

## Pull requests

- Keep each PR focused on one change.
- Include tests for behaviour changes when practical.
- Update README or other docs when a command, configuration value, or supported provider changes.
- Use clear commit messages such as `fix: handle empty source directories`.
- Be respectful in review; see the [Code of Conduct](CODE_OF_CONDUCT.md).

## Good first contributions

Documentation fixes, provider setup examples, reproducible bug reports, tests, and small usability improvements are all welcome. Look for issues labelled `good first issue` once they are available.
