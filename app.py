from flask import Flask, request, send_file
import pickle
import os

# Load model and vectorizer
with open("model.pkl", "rb") as f:
    model = pickle.load(f)

with open("vectorizer.pkl", "rb") as f:
    vectorizer = pickle.load(f)

app = Flask(__name__)

# Serve CSS, JS, or image files manually
@app.route('/<path:filename>')
def serve_static_files(filename):
    return send_file(filename)

@app.route("/", methods=["GET", "POST"])
def home():
    if request.method == "POST":
        message = request.form.get("message", "").strip()
        if message:
            transformed = vectorizer.transform([message])
            pred = model.predict(transformed)[0]
            prediction = "Spam" if pred == 1 else "Ham"

            # Return result with styled inline display
            return f"""
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Spam Detector</title>
                <link rel="stylesheet" href="styles.css">
            </head>
            <body class="dark">
                <header class="bar">
                    <div class="brand">📩 Intelligent Spam Classifier</div>
                </header>
                <main class="shell">
                    <section class="card">
                        <h2>Prediction Result</h2>
                        <p><strong>Message:</strong> {message}</p>
                        <p><strong>Prediction:</strong> 
                           <span class="{prediction.lower()}">{prediction}</span>
                        </p>
                        <a href="/" class="btn primary">Go Back</a>
                    </section>
                </main>
            </body>
            </html>
            """
    return send_file("index.html")

if __name__ == "__main__":
    app.run(debug=True)
