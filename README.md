# GATE Prep Platform

A study platform for GATE preparation, built with a Next.js frontend and a FastAPI-based Python backend for model training and prediction.

## Features

- Topic-based GATE quiz interface
- Quiz result tracking and progress dashboard
- Login, register, and profile pages
- Machine learning backend for probability prediction
- Dataset support under `Gate Dataset` and `Gate_Quiz_Dataset`

## Tech Stack

- Frontend: Next.js 16, React 19, Tailwind CSS, Recharts
- Backend: FastAPI, Uvicorn, scikit-learn, pandas, numpy

## Getting Started

### Frontend setup

From the project root:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

### Backend setup

From `ml_backend`:

```bash
cd ml_backend
python -m pip install -r requirements.txt
python -m uvicorn api:app --reload --host 127.0.0.1 --port 8000
```

The backend API is available at `http://127.0.0.1:8000`.

## Available Scripts

- `npm run dev` - start the frontend development server
- `npm run build` - build the frontend for production
- `npm run start` - start the production server
- `npm run lint` - run ESLint

## Backend Scripts / Files

- `ml_backend/api.py` - FastAPI application for serving predictions
- `ml_backend/train_models.py` - training script for the predictive model
- `ml_backend/requirements.txt` - Python dependencies

## Project Structure

- `app/` - Next.js application pages and routes
- `components/` - reusable UI components
- `data/` - quiz question bank and topic probability data
- `public/` - static assets such as images
- `ml_backend/` - Python ML backend and API
- `scripts/` - utility and data processing scripts
- `Gate Dataset/` - dataset metadata and question bank CSV
- `Gate_Quiz_Dataset/` - exam question dataset organized by year

## Data Processing Scripts

- `scripts/extract_pyq.py` - Extracts questions from raw GATE PDF files using the Gemini API and updates `data/pyq_bank.json`.
- `scripts/calc_probabilities.js` - Computes and updates the historical topic probabilities based on the dataset, updating `data/topic_probabilities.json`.

## Notes

- The frontend and backend run independently.
- Update `data/pyq_bank.json` and `data/topic_probabilities.json` to change quiz content and probabilities.
- Use the `ml_backend/train_models.py` script to retrain the prediction model when dataset changes.

## License

This project is provided as-is.
