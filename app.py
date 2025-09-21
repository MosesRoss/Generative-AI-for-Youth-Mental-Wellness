
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/mood', methods=['POST'])
def update_mood():
    mood = request.json.get('mood')
    insight = f"Your mood is {mood}. Try engaging in creative activities!"
    return jsonify({'insight': insight, 'mood': mood})

@app.route('/ai-chat', methods=['POST'])
def ai_chat():
    message = request.json.get('message')
    # Simulating AI response for now
    response = "It sounds like you're feeling a bit overwhelmed. How about some relaxation techniques?"
    return jsonify({'response': response})

if __name__ == "__main__":
    app.run(debug=True)
    