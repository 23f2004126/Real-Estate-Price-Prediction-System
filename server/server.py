from flask import Flask, request, jsonify, send_from_directory
import util
import os

# --------------------------------------------------
# Path Setup
# --------------------------------------------------

# Absolute path to this server folder
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Absolute path to client folder (../client)
CLIENT_FOLDER = os.path.abspath(os.path.join(BASE_DIR, "../client"))

app = Flask(__name__)

# --------------------------------------------------
# Serve Frontend (HTML, JS, CSS)
# --------------------------------------------------

@app.route("/")
def home():
    return send_from_directory(CLIENT_FOLDER, "app.html")


@app.route("/<path:filename>")
def static_files(filename):
    return send_from_directory(CLIENT_FOLDER, filename)


# --------------------------------------------------
# API Routes
# --------------------------------------------------

@app.route('/get_location_names', methods=['GET'])
def get_location_names():
    try:
        return jsonify({
            'locations': util.get_location_names()
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/predict_home_price', methods=['POST'])
def predict_home_price():
    try:
        total_sqft = float(request.form['total_sqft'])
        location = request.form['location']
        bhk = int(request.form['bhk'])
        bath = int(request.form['bath'])

        estimated_price = util.get_estimated_price(location, total_sqft, bhk, bath)

        return jsonify({
            'estimated_price': estimated_price
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400


# --------------------------------------------------
# Main (THIS PART IS CRITICAL FOR RENDER)
# --------------------------------------------------

if __name__ == "__main__":
    print("Starting Flask Server For Home Price Prediction...")

    # Load ML artifacts once at startup
    util.load_saved_artifacts()

    # Render provides PORT via environment variable
    port = int(os.environ.get("PORT", 5000))

    # MUST bind to 0.0.0.0 for Render
    app.run(host="0.0.0.0", port=port)
