from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import json
import locale
import sys
import os


sys.stdout.reconfigure(encoding='utf-8')
os.environ["PYTHONIOENCODING"] = "utf-8"
locale.setlocale(category=locale.LC_ALL, locale="en_GB.UTF-8")

# Load the trained model
MODEL_PATH = 'python/vgg16_model.h5'
model = load_model(MODEL_PATH)

CLASS_NAMES = ['Bacterial Blight', 'Curl Virus', 'Fussarium Wilt', 'Healthy']

def predict(file_path):
    """Predict cotton disease from an image."""
    if not os.path.exists(file_path):
        return {"error": "File not found"}
    
    # Load and preprocess the image
    img = image.load_img(file_path, target_size=(224, 224))
    img_array = image.img_to_array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    
    # Make prediction
    predictions = model.predict(img_array)
    predicted_class = CLASS_NAMES[np.argmax(predictions)]
    confidence = float(np.max(predictions) * 100)
    
    return {
        "class": predicted_class,
        "confidence": round(confidence, 2)
    }

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python predict.py <file_path>")
        sys.exit(1)
    
    file_path = sys.argv[1]
    result = predict(file_path)
    print(json.dumps(result, ensure_ascii=False))
