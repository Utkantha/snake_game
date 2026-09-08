from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import json
import os
from datetime import datetime
from typing import List, Dict
from config import Config

app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

# Data file for storing scores
SCORES_FILE = app.config['SCORES_FILE']
MAX_LEADERBOARD_ENTRIES = app.config['MAX_LEADERBOARD_ENTRIES']

def load_scores() -> List[Dict]:
    """Load scores from JSON file"""
    if os.path.exists(SCORES_FILE):
        try:
            with open(SCORES_FILE, 'r') as f:
                return json.load(f)
        except (json.JSONDecodeError, IOError):
            return []
    return []

def save_scores(scores: List[Dict]) -> None:
    """Save scores to JSON file"""
    try:
        with open(SCORES_FILE, 'w') as f:
            json.dump(scores, f, indent=2)
    except IOError as e:
        print(f"Error saving scores: {e}")

def get_top_scores(limit: int = MAX_LEADERBOARD_ENTRIES) -> List[Dict]:
    """Get top N scores sorted by score (descending)"""
    scores = load_scores()
    scores.sort(key=lambda x: x.get('score', 0), reverse=True)
    return scores[:limit]

@app.route('/')
def index():
    """Serve the main game page"""
    return render_template('index.html')

@app.route('/api/scores', methods=['GET'])
def get_scores():
    """Get top scores for leaderboard"""
    try:
        top_scores = get_top_scores()
        return jsonify({
            'success': True,
            'scores': top_scores
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/scores', methods=['POST'])
def add_score():
    """Add a new score to the leaderboard"""
    try:
        data = request.get_json()
        
        if not data or 'score' not in data:
            return jsonify({
                'success': False,
                'error': 'Score is required'
            }), 400
        
        score_value = int(data['score'])
        
        if score_value < 0:
            return jsonify({
                'success': False,
                'error': 'Score must be non-negative'
            }), 400
        
        # Load existing scores
        scores = load_scores()
        
        # Add new score
        new_entry = {
            'score': score_value,
            'timestamp': datetime.now().isoformat(),
            'player': data.get('player', 'Anonymous')
        }
        scores.append(new_entry)
        
        # Save scores
        save_scores(scores)
        
        # Return updated top scores
        top_scores = get_top_scores()
        
        return jsonify({
            'success': True,
            'message': 'Score saved successfully',
            'scores': top_scores
        }), 201
        
    except ValueError:
        return jsonify({
            'success': False,
            'error': 'Invalid score format'
        }), 400
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'Snake Game API'
    }), 200

if __name__ == '__main__':
    # Create scores file if it doesn't exist
    if not os.path.exists(SCORES_FILE):
        save_scores([])
    
    # Run the Flask app
    app.run(
        debug=app.config['DEBUG'],
        host=app.config['HOST'],
        port=app.config['PORT']
    )

