from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
import uvicorn
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(title="GATE Prep ML API")

# Add CORS middleware to allow requests from the Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to localhost:3000
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for models
score_predictor = None
air_predictor = None
topic_recommender = None
recommender_features = None

@app.on_event("startup")
def load_models():
    global score_predictor, air_predictor, topic_recommender, recommender_features
    if os.path.exists('models/score_predictor.pkl'):
        score_predictor = joblib.load('models/score_predictor.pkl')
        air_predictor = joblib.load('models/air_predictor.pkl')
        topic_recommender = joblib.load('models/topic_recommender.pkl')
        recommender_features = joblib.load('models/recommender_features.pkl')
    else:
        print("WARNING: Models not found. Run train_models.py first.")

class PerformanceInput(BaseModel):
    mock_test_1: float
    mock_test_2: float
    mock_test_3: float
    study_hours: float
    avg_time_per_question: float

class TopicsInput(BaseModel):
    Computer_Networks: float
    Operating_Systems: float
    Mathematics: float
    General_Aptitude: float
    Programming_Data_Structures: float
    Computer_Organization: float
    Digital_Logic: float
    Theory_of_Computation: float

@app.post("/predict-air")
def predict_score_and_air(data: PerformanceInput):
    if not score_predictor:
        return {"error": "Model not loaded"}
    
    df = pd.DataFrame([data.dict()])
    score = score_predictor.predict(df)[0]
    air = air_predictor.predict(df)[0]
    return {"predicted_score": round(score, 2), "predicted_air": int(air)}

@app.post("/recommend-topic")
def recommend_topic(data: TopicsInput):
    if not topic_recommender:
        return {"error": "Model not loaded"}
        
    input_dict = data.dict()
    feature_mapping = {
        'Computer_Networks': 'Computer Networks',
        'Operating_Systems': 'Operating Systems',
        'Mathematics': 'Mathematics',
        'General_Aptitude': 'General Aptitude',
        'Programming_Data_Structures': 'Programming & Data Structures',
        'Computer_Organization': 'Computer Organization',
        'Digital_Logic': 'Digital Logic',
        'Theory_of_Computation': 'Theory of Computation'
    }
    
    df_data = {feature_mapping[k]: [v] for k, v in input_dict.items()}
    df = pd.DataFrame(df_data)
    
    # Ensure correct column order using the saved feature list
    df = df[recommender_features]
    
    predicted_topic = topic_recommender.predict(df)[0]
    return {"recommended_topic": predicted_topic}

if __name__ == '__main__':
    uvicorn.run("api:app", host='0.0.0.0', port=8000, reload=True)
