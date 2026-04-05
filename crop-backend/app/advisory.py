# 🌾 Indian Crop Disease Advisory System

def get_advisory(disease):
    specific_advice = {
        "Apple___Apple_scab": {
            "solution_en": "Spray Mancozeb 2g per litre water.",
            "solution_hi": "मैनकोजेब 2 ग्राम प्रति लीटर पानी में छिड़काव करें।",
            "product": "Dithane M-45",
            "cost": "₹200-300 per acre",
        },
        "Potato___Late_blight": {
            "solution_en": "Use Metalaxyl fungicide spray.",
            "solution_hi": "मेटालैक्सिल दवा का छिड़काव करें।",
            "product": "Ridomil Gold",
            "cost": "₹250 per acre",
        },
        "Potato___Early_blight": {
            "solution_en": "Spray Mancozeb or Chlorothalonil.",
            "solution_hi": "मैनकोजेब या क्लोरोथैलोनिल का छिड़काव करें।",
            "product": "Kavach",
            "cost": "₹200 per acre",
        },
        "Tomato___Tomato_Yellow_Leaf_Curl_Virus": {
            "solution_en": "Control whiteflies using recommended insecticides.",
            "solution_hi": "सफेद मक्खी को नियंत्रित करने के लिए उचित कीटनाशक का उपयोग करें।",
            "product": "Imidacloprid",
            "cost": "₹300 per acre",
        },
        "Tomato___Late_blight": {
            "solution_en": "Apply fungicide regularly at recommended intervals.",
            "solution_hi": "अनुशंसित अंतराल पर नियमित रूप से फफूंदनाशी का छिड़काव करें।",
            "product": "Ridomil",
            "cost": "₹250 per acre",
        },
        "Corn_(maize)___Common_rust_": {
            "solution_en": "Use fungicide spray at an early stage.",
            "solution_hi": "शुरुआती अवस्था में फफूंदनाशी का छिड़काव करें।",
            "product": "Tilt",
            "cost": "₹200 per acre",
        },
        "Grape___Black_rot": {
            "solution_en": "Remove infected leaves and spray fungicide.",
            "solution_hi": "संक्रमित पत्तियां हटाएं और दवा का छिड़काव करें।",
            "product": "Mancozeb",
            "cost": "₹250 per acre",
        },
    }

    if disease in specific_advice:
        return specific_advice[disease]

    disease_lower = disease.lower()

    if (
        "blight" in disease_lower
        or "rot" in disease_lower
        or "mold" in disease_lower
        or "spot" in disease_lower
        or "scab" in disease_lower
        or "mildew" in disease_lower
        or "rust" in disease_lower
        or "leaf_blight" in disease_lower
    ):
        return {
            "solution_en": "Apply fungicide spray and avoid excess moisture in the field.",
            "solution_hi": "फफूंदनाशी का छिड़काव करें और खेत में अधिक नमी से बचें।",
            "product": "Mancozeb / Chlorothalonil",
            "cost": "₹200-300 per acre",
        }

    if "virus" in disease_lower or "mosaic" in disease_lower or "curl" in disease_lower:
        return {
            "solution_en": "Remove infected plants and control insect vectors immediately.",
            "solution_hi": "संक्रमित पौधों को हटाएं और कीट वाहकों को तुरंत नियंत्रित करें।",
            "product": "Imidacloprid",
            "cost": "₹300 per acre",
        }

    if "bacterial" in disease_lower:
        return {
            "solution_en": "Use copper-based bactericide spray as recommended.",
            "solution_hi": "अनुशंसित मात्रा में कॉपर आधारित दवा का छिड़काव करें।",
            "product": "Copper Oxychloride",
            "cost": "₹250 per acre",
        }

    if "mite" in disease_lower:
        return {
            "solution_en": "Use a recommended miticide and monitor leaf damage closely.",
            "solution_hi": "उपयुक्त माइटनाशी का उपयोग करें और पत्तियों के नुकसान पर नजर रखें।",
            "product": "Abamectin",
            "cost": "₹300-400 per acre",
        }

    return {
        "solution_en": "Consult an agriculture expert for proper diagnosis and treatment.",
        "solution_hi": "सही उपचार और पहचान के लिए कृषि विशेषज्ञ से संपर्क करें।",
        "product": "N/A",
        "cost": "N/A",
    }