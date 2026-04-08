# 🔮 Cinematic Comment Sentiment Analyzer

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Flask](https://img.shields.io/badge/flask-%23000.svg?style=for-the-badge&logo=flask&logoColor=white)
![Scikit-Learn](https://img.shields.io/badge/scikit--learn-%23F7931E.svg?style=for-the-badge&logo=scikit-learn&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

A full-stack, end-to-end Machine Learning web application designed to analyze text sentiment in real-time. This project features a robust Natural Language Processing (NLP) pipeline powered by LightGBM and TF-IDF vectorization, served via a Python Flask API, and visualized through an ultra-modern, cinematic React web interface.

> **Note to Evaluators/Professor:** This repository contains the complete software engineering lifecycle of this project—from data gathering and model building to API deployment and frontend UI engineering.

---

## 📸 Interface Preview

*(Insert your screenshots/GIFs of the web interface working here!)*

> `![UI Preview](./assets/ui-preview.png)`

---

## ✨ Key Features

- **Advanced ML Pipeline**: Implements text preprocessing, TF-IDF feature extraction, and high-performance classification using `LightGBM`.
- **Dynamic Visualizations**: The backend dynamically generates pie charts, word clouds, and temporal trend graphs, sending them directly to the frontend.
- **REST API Architecture**: Features a decoupled architecture where a Flask backend strictly serves JSON data and visualization blobs, allowing maximum scalability.
- **Cinematic UI/UX**: The frontend was custom-built using Vite/React, Tailwind CSS, and Framer Motion, featuring custom glassmorphism panels, complex layer-blending backgrounds, and animated data counters.

---

## 📂 Project Structure

The project is strictly separated into three distinct domains:

```text
📦 Comment-Sentiment-Analysis
 ┣ 📂 src/              # Machine Learning Pipeline
 │ ┣ 📜 data_preprocessing.py # Text cleaning, tokenization, lemmatizing
 │ ┣ 📜 model_building.py     # TF-IDF Vectorization & LightGBM Training
 │ ┗ 📜 model_evaluation.py   # Metrics and MLflow tracking
 ┣ 📂 flask_app/        # Backend API Server
 │ ┣ 📜 app.py                # Main Flask endpoints and Matplotlib generation
 │ ┗ 📜 model.pkl             # Serialized trained models
 ┗ 📂 frontend/         # React Application UI
   ┣ 📂 src/                  # React Components & Logic
   ┣ 📜 tailwind.config.js    # Cinematic styling system
   ┗ 📜 package.json
```

---

## 🚀 How to Run Locally

Because of the modern decoupled architecture, you will need to run both the Backend (Flask) and Frontend (Vite) servers.

### 1. Start the Flask Backend (API & Model)
Open a terminal at the root of the project:
```bash
# Optional: Create and activate a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask App
cd flask_app
python app.py
```
> The API will now be running on `http://127.0.0.1:5000/`

### 2. Start the React Frontend
Open a **second** terminal window at the root of the project:
```bash
# Navigate to the frontend directory
cd frontend

# Install Node dependencies
npm install

# Start the Vite development server
npm run dev
```
> The cinematic UI will now be available at `http://localhost:5173/`


---

## 📈 ML Methodology Snapshot
* **Vectorization**: TF-IDF (Term Frequency-Inverse Document Frequency)
* **Algorithm**: LightGBM Classifier (Gradient Boosting Framework)
* **Evaluation Metrics**: Logs Precision, Recall, F1-score via custom evaluation pipelines.
