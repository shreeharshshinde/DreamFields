# DreamFields

DreamFields is a web-based career guidance platform. This repository contains the source code for the backend server and frontend application.

## Project Structure

- **Server/**: Node.js/Express backend with Python integration for AI features.
    - `controllers/`: Request handlers.
    - `models/`: Mongoose schemas.
    - `routes/`: API routes.
    - `scripts/`: Python scripts for AI generation (`generate_questions.py`, `get_recommendations.py`).
- **frontend/**: Frontend application (React/Vite).

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- Python (v3.8+)
- MongoDB

### Backend Setup (Server)

1.  Navigate to the `Server` directory:
    ```bash
    cd Server
    ```

2.  Install Node.js dependencies:
    ```bash
    npm install
    ```

3.  Set up Python environment:
    ```bash
    # Create a virtual environment (optional but recommended)
    python -m venv venv
    
    # Activate virtual environment
    # Windows:
    .\venv\Scripts\activate
    # Linux/Mac:
    source venv/bin/activate
    
    # Install Python dependencies
    pip install -r requirements.txt
    ```
    *Note: `requirements.txt` should contain `meta-ai-api`.*

4.  Environment Variables:
    Create a `.env` file in `Server/` with the following variables:
    ```env
    PORT=4000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    ```
    *(Refer to `envfile.txt` if available)*

5.  Start the Server:
    ```bash
    # Development mode
    npm run dev
    
    # Production start
    npm start
    ```

### Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

## API Endpoints

### Auth
- `POST /api/v1/signup`: Register a new user.
- `POST /api/v1/login`: Login user.

### Quiz
- `POST /api/v1/quiz/startQuiz`: Generate quiz questions (Uses AI).
- `GET /api/v1/quiz/getQuiz`: Retrieve the latest quiz.
- `POST /api/v1/quiz/submitAnswers`: Submit answers and get recommendations (Uses AI).
- `GET /api/v1/quiz/getLatestRecommendation`: Retrieve the latest recommendation.

## Docker

To run with Docker:
```bash
sudo docker run -p 3000:3000 dream_frontend
sudo docker run -p 5000:5000 dream_backend
```