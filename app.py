from flask import Flask, render_template, jsonify
import random
import logging
import os

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "change-this-secret-before-deployment")

logging.basicConfig(level=logging.INFO)

MESSAGES = [
    "Unknown presence detected!",
    "No paranormal activity!",
    "Strange energy detected!",
    "Area appears quiet!"
]

@app.get("/")
def home():
    return render_template("index.html")

@app.get("/api/scan")
def scan():
    """Return a fictional paranormal reading for entertainment only."""
    try:
        return jsonify({
            "success": True,
            "detected": random.choice([True, False]),
            "activity": random.randint(0, 100),
            "message": random.choice(MESSAGES)
        })
    except Exception:
        app.logger.exception("Simulation scan failed")
        return jsonify({
            "success": False,
            "message": "Simulation unavailable"
        }), 500

if __name__ == "__main__":
    # Local development only. Use Gunicorn for production hosting.
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", 5000)), debug=False)
