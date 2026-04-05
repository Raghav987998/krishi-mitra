from flask import Flask
from app.routes import main

app = Flask(__name__)

# Register routes
app.register_blueprint(main)

@app.route("/")
def home():
    return "Backend is running 🚀"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)