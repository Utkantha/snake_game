#!/usr/bin/env python
"""
Production-ready startup script for Snake Game
"""
from app import app
import os

if __name__ == '__main__':
    # Ensure scores file exists
    from app import SCORES_FILE, save_scores
    if not os.path.exists(SCORES_FILE):
        save_scores([])
    
    # Run the application
    app.run(
        debug=app.config['DEBUG'],
        host=app.config['HOST'],
        port=app.config['PORT']
    )

