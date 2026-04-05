from flask import Blueprint, request, jsonify
from .model import predict_image
from .weather import get_weather

import json
from datetime import datetime

HISTORY_FILE = "field_history.json"


def load_history():
    try:
        with open(HISTORY_FILE, "r") as f:
            return json.load(f)
    except:
        return {}


def save_history(data):
    with open(HISTORY_FILE, "w") as f:
        json.dump(data, f, indent=4)


def check_recurrence(history, field_id, disease_name):
    if field_id not in history:
        return False, 0

    count = 0
    for record in history[field_id]:
        if record["disease"] == disease_name:
            count += 1

    if count >= 2:
        return True, count

    return False, count


def calculate_risk(count, irrigation, crop_age):
    risk = "LOW"

    if count >= 5 or irrigation == "flood":
        risk = "HIGH"
    elif count >= 3:
        risk = "MEDIUM"
    else:
        risk = "LOW"

    if crop_age == "young" and risk == "HIGH":
        risk = "MEDIUM"

    return risk


main = Blueprint("main", __name__)


@main.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "CropCare backend is running 🚀"
    })


@main.route("/weather", methods=["GET"])
def weather():
    try:
        city = request.args.get("city", "Mohali")
        weather_data = get_weather(city)
        return jsonify(weather_data)
    except Exception as e:
        return jsonify({
            "error": f"Failed to fetch weather: {str(e)}"
        }), 500


@main.route("/predict", methods=["POST"])
def predict():
    try:
        if "image" not in request.files:
            return jsonify({"error": "No image uploaded"}), 400

        file = request.files["image"]

        crop_age = request.form.get("crop_age", "unknown")
        irrigation = request.form.get("irrigation", "unknown")
        field_id = request.form.get("field_id", "default_field")
        city = request.form.get("city", "Mohali")

        result = predict_image(file, crop_age, irrigation)

        result["crop_age"] = crop_age
        result["irrigation"] = irrigation
        result["field_id"] = field_id
        result["city"] = city

        weather_data = get_weather(city)
        result["weather"] = weather_data

        history = load_history()

        if field_id not in history:
            history[field_id] = []

        disease_name = result.get("disease", "Unknown")

        history[field_id].append({
            "disease": disease_name,
            "date": datetime.now().strftime("%Y-%m-%d")
        })

        save_history(history)

        is_repeated, count = check_recurrence(history, field_id, disease_name)

        if is_repeated:
            result["warning"] = (
                f"⚠️ This disease has occurred {count} times in your field"
            )
            result["prevention"] = (
                "Use crop rotation, soil treatment, and preventive fungicide spray."
            )

        risk = calculate_risk(count, irrigation, crop_age)
        result["risk_level"] = risk

        return jsonify(result)

    except Exception as e:
        return jsonify({
            "error": f"Prediction failed: {str(e)}"
        }), 500