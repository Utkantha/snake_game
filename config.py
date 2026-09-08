"""
Configuration file for Snake Game
"""
import os

class Config:
    """Base configuration"""
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    SCORES_FILE = os.environ.get('SCORES_FILE') or 'scores.json'
    MAX_LEADERBOARD_ENTRIES = int(os.environ.get('MAX_LEADERBOARD_ENTRIES', 10))
    
    # Flask settings
    DEBUG = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    HOST = os.environ.get('FLASK_HOST', '0.0.0.0')
    PORT = int(os.environ.get('FLASK_PORT', 5000))

class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False
    SECRET_KEY = os.environ.get('SECRET_KEY') or os.urandom(32)

class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True

