# INAYA GHOST DETECTOR

A Flask-powered, spooky entertainment website with an optional local webcam preview and randomly generated fictional scan results.

## Important
This project does not detect real ghosts or paranormal activity. The scan endpoint returns random demo data. Camera access is optional; the browser displays the camera preview locally and the app does not upload or store camera footage.

## Run locally
1. Install Python 3.10 or newer.
2. Open a terminal in this project folder.
3. Create and activate a virtual environment (recommended):
   - Windows: `py -m venv .venv` then `.venv\\Scripts\\activate`
   - macOS/Linux: `python3 -m venv .venv` then `source .venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Start: `python app.py`
6. Visit `http://127.0.0.1:5000`

## Deploy
Deploy the folder to a Python hosting provider such as Railway. Use:
- Build command: `pip install -r requirements.txt`
- Start command: `gunicorn app:app`
- Set an environment variable `SECRET_KEY` to a long random secret.

Camera access generally requires HTTPS on deployed websites. Grant permission only if you want to use the optional preview.
