import pandas as pd
import numpy as np
import os

def generate_performance_data(num_samples=1000):
    np.random.seed(42)
    # Generate mock test scores (out of 100)
    mock_1 = np.random.normal(50, 15, num_samples)
    mock_2 = mock_1 + np.random.normal(5, 5, num_samples) # Slight improvement
    mock_3 = mock_2 + np.random.normal(3, 5, num_samples)
    
    # Clip scores to be between 0 and 100
    mock_1 = np.clip(mock_1, 0, 100)
    mock_2 = np.clip(mock_2, 0, 100)
    mock_3 = np.clip(mock_3, 0, 100)
    
    # Generate study metadata
    study_hours_per_week = np.random.normal(20, 8, num_samples)
    avg_time_per_question = np.random.normal(2.5, 0.5, num_samples) # minutes
    
    # Calculate final GATE score with some noise
    final_score = (mock_3 * 0.7) + (study_hours_per_week * 0.5) - (avg_time_per_question * 2) + np.random.normal(0, 5, num_samples)
    final_score = np.clip(final_score, 0, 100)
    
    # Determine AIR based on final score (higher score -> lower rank)
    # This is a synthetic inverse curve
    final_air = 100000 * np.exp(-0.06 * final_score) + np.random.normal(0, 100, num_samples)
    final_air = np.clip(final_air, 1, 100000).astype(int)
    
    df = pd.DataFrame({
        'mock_test_1': mock_1,
        'mock_test_2': mock_2,
        'mock_test_3': mock_3,
        'study_hours': study_hours_per_week,
        'avg_time_per_question': avg_time_per_question,
        'final_score': final_score,
        'final_air': final_air
    })
    
    df.to_csv('student_performance.csv', index=False)
    print("Generated student_performance.csv")

def generate_recommendation_data(num_samples=2000):
    np.random.seed(123)
    topics = ['Computer Networks', 'Operating Systems', 'Mathematics', 'General Aptitude', 
              'Programming & Data Structures', 'Computer Organization', 'Digital Logic', 'Theory of Computation']
    
    # Generate current mock scores per topic (out of 10)
    data = {}
    for topic in topics:
        data[topic] = np.clip(np.random.normal(5, 2, num_samples), 0, 10)
        
    df = pd.DataFrame(data)
    
    # The logic for 'best next topic' synthetically: 
    # Usually it's the topic with a low score but high potential weightage.
    # To keep the ML target simple, we simulate that students who focused on their lowest scoring subject saw the most gain.
    # We will pick the lowest scoring topic as the target label.
    def get_best_topic(row):
        return row.idxmin()
        
    df['next_best_topic'] = df.apply(get_best_topic, axis=1)
    
    df.to_csv('study_history.csv', index=False)
    print("Generated study_history.csv")

if __name__ == '__main__':
    generate_performance_data()
    generate_recommendation_data()
