import requests

API_KEY = "393eabd81f66432198e233744260404"


def get_weather(city="Mohali"):
    try:
        url = f"http://api.weatherapi.com/v1/current.json?key={API_KEY}&q={city}&aqi=no"

        response = requests.get(url, timeout=5)

        if response.status_code != 200:
            return {
                "temp": None,
                "humidity": None,
                "condition": "Unavailable",
                "error": "Weather API failed"
            }

        data = response.json()

        current = data.get("current", {})
        condition = current.get("condition", {})

        return {
            "temp": current.get("temp_c"),
            "humidity": current.get("humidity"),
            "condition": condition.get("text", "Unknown"),
        }

    except Exception as e:
        return {
            "temp": None,
            "humidity": None,
            "condition": "Unavailable",
            "error": str(e)
        }