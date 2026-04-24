import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, accuracy_score
import joblib
import os

def train_predictor():
    print("Training AIR & Score Predictor...")
    df = pd.read_csv('student_performance.csv')
    
    # We want to predict final_score and final_air
    X = df[['mock_test_1', 'mock_test_2', 'mock_test_3', 'study_hours', 'avg_time_per_question']]
    y_score = df['final_score']
    y_air = df['final_air']
    
    X_train, X_test, y_s_train, y_s_test, y_a_train, y_a_test = train_test_split(X, y_score, y_air, test_size=0.2, random_state=42)
    
    # Train Score Predictor
    score_model = RandomForestRegressor(n_estimators=100, random_state=42)
    score_model.fit(X_train, y_s_train)
    score_pred = score_model.predict(X_test)
    print(f"Score Model MSE: {mean_squared_error(y_s_test, score_pred):.2f}")
    
    # Train AIR Predictor
    air_model = RandomForestRegressor(n_estimators=100, random_state=42)
    air_model.fit(X_train, y_a_train)
    air_pred = air_model.predict(X_test)
    print(f"AIR Model MSE: {mean_squared_error(y_a_test, air_pred):.2f}")
    
    # Save models
    os.makedirs('models', exist_ok=True)
    joblib.dump(score_model, 'models/score_predictor.pkl')
    joblib.dump(air_model, 'models/air_predictor.pkl')
    print("Saved Predictor Models to models/\n")

def train_recommender():
    print("Training Topic Recommender...")
    df = pd.read_csv('study_history.csv')
    
    X = df.drop('next_best_topic', axis=1)
    y = df['next_best_topic']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Simple Decision Tree Classifier
    model = DecisionTreeClassifier(max_depth=5, random_state=42)
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    print(f"Recommender Accuracy: {accuracy_score(y_test, y_pred):.2f}")
    
    # Save model and feature names
    joblib.dump(model, 'models/topic_recommender.pkl')
    joblib.dump(list(X.columns), 'models/recommender_features.pkl')
    print("Saved Recommender Model to models/\n")

if __name__ == '__main__':
    if not os.path.exists('student_performance.csv') or not os.path.exists('study_history.csv'):
        print("Data files missing. Please run generate_data.py first.")
    else:
        train_predictor()
        train_recommender()
