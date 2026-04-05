import io

import numpy as np
import tensorflow as tf
from PIL import Image

from .advisory import get_advisory

# Load TFLite model once
interpreter = tf.lite.Interpreter(model_path="models/crop_disease_model.tflite")
interpreter.allocate_tensors()

input_details = interpreter.get_input_details()
output_details = interpreter.get_output_details()

class_labels = [
    "Apple___Apple_scab",
    "Apple___Black_rot",
    "Apple___Cedar_apple_rust",
    "Apple___healthy",
    "Blueberry___healthy",
    "Cherry_(including_sour)___Powdery_mildew",
    "Cherry_(including_sour)___healthy",
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
    "Corn_(maize)___Common_rust_",
    "Corn_(maize)___Northern_Leaf_Blight",
    "Corn_(maize)___healthy",
    "Grape___Black_rot",
    "Grape___Esca_(Black_Measles)",
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
    "Grape___healthy",
    "Orange___Haunglongbing_(Citrus_greening)",
    "Peach___Bacterial_spot",
    "Peach___healthy",
    "Pepper,_bell___Bacterial_spot",
    "Pepper,_bell___healthy",
    "Potato___Early_blight",
    "Potato___Late_blight",
    "Potato___healthy",
    "Raspberry___healthy",
    "Soybean___healthy",
    "Squash___Powdery_mildew",
    "Strawberry___Leaf_scorch",
    "Strawberry___healthy",
    "Tomato___Bacterial_spot",
    "Tomato___Early_blight",
    "Tomato___Late_blight",
    "Tomato___Leaf_Mold",
    "Tomato___Septoria_leaf_spot",
    "Tomato___Spider_mites Two-spotted_spider_mite",
    "Tomato___Target_Spot",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato___Tomato_mosaic_virus",
    "Tomato___healthy",
]


def format_crop_name(name: str) -> str:
    return (
        name.replace("_", " ")
        .replace(",", "")
        .replace("(", " (")
        .replace("  ", " ")
        .strip()
    )


def format_disease_name(raw_name: str) -> str:
    crop, disease = raw_name.split("___")
    crop = format_crop_name(crop)
    disease = disease.replace("_", " ").strip().title()
    return f"{crop} {disease}".strip()


hindi_disease_map = {
    "Apple Scab": "सेब का स्कैब रोग",
    "Black Rot": "काला सड़न रोग",
    "Early Blight": "अर्ली ब्लाइट रोग",
    "Late Blight": "लेट ब्लाइट रोग",
    "Leaf Mold": "पत्ती फफूंद रोग",
    "Septoria Leaf Spot": "सेप्टोरिया पत्ती धब्बा रोग",
    "Target Spot": "टारगेट स्पॉट रोग",
    "Yellow Leaf Curl Virus": "पीला पत्ता मुड़न वायरस रोग",
}


def get_hindi_name(english_name: str) -> str:
    for key, value in hindi_disease_map.items():
        if key.lower() in english_name.lower():
            return value
    return "रोग की पहचान हुई है"


def preprocess_image(file) -> np.ndarray:
    file.seek(0)
    image_bytes = file.read()

    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = img.resize((224, 224))

    img_array = np.array(img, dtype=np.float32)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = img_array / 255.0

    return img_array


def predict_image(file, crop_age="unknown", irrigation="unknown"):
    img_array = preprocess_image(file)

    interpreter.set_tensor(input_details[0]["index"], img_array)
    interpreter.invoke()
    prediction = interpreter.get_tensor(output_details[0]["index"])

    predicted_index = int(np.argmax(prediction))
    predicted_class = class_labels[predicted_index]
    confidence = float(np.max(prediction))

    crop_name = format_crop_name(predicted_class.split("___")[0])

    if "healthy" in predicted_class.lower():
        return {
            "status": "Healthy",
            "crop": crop_name,
            "disease": f"{crop_name} Healthy",
            "confidence": confidence,
            "message": "Crop is healthy. No disease detected.",
            "message_en": "Crop is healthy. No disease detected.",
            "message_hi": "फसल स्वस्थ है, कोई बीमारी नहीं मिली",
            "advisory": "Maintain regular monitoring, proper irrigation, and balanced nutrition.",
            "solution_en": "Maintain regular monitoring, proper irrigation, and balanced nutrition.",
            "solution_hi": "नियमित निगरानी, उचित सिंचाई और संतुलित पोषण बनाए रखें।",
            "precautions": [
                "Inspect leaves regularly",
                "Avoid overwatering",
                "Keep field hygiene maintained",
            ],
        }

    advice = get_advisory(predicted_class)

    formatted_name = format_disease_name(predicted_class)
    hindi_name = get_hindi_name(formatted_name)

    solution_en = advice.get("solution_en", "")
    solution_hi = advice.get("solution_hi", "")

    if crop_age == "young":
        solution_en += " (Use mild dosage)"
        solution_hi += " (कम मात्रा में उपयोग करें)"
    elif crop_age == "mature":
        solution_en += " (Use full dosage)"
        solution_hi += " (पूरी मात्रा में उपयोग करें)"

    if irrigation == "flood":
        solution_en += " | High fungal risk"
        solution_hi += " | फंगल रोग का खतरा अधिक"
    elif irrigation == "drip":
        solution_en += " | Lower fungal risk"
        solution_hi += " | फंगल रोग का खतरा कम"

    return {
        "status": "Diseased",
        "crop": crop_name,
        "disease": formatted_name,
        "disease_hi": hindi_name,
        "confidence": confidence,
        "message": "Disease detected. Treatment required.",
        "message_en": "Disease detected. Treatment required.",
        "message_hi": "बीमारी पाई गई है, इलाज आवश्यक है",
        "advisory": solution_en,
        "solution_en": solution_en,
        "solution_hi": solution_hi,
        "product": advice.get("product", ""),
        "cost": advice.get("cost", ""),
        "recommendations": [
            "Remove affected leaves if possible",
            "Monitor disease spread daily",
            "Apply recommended treatment on time",
        ],
    }