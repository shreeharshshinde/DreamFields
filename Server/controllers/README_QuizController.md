# QuizController Documentation

This document provides a detailed step-by-step explanation of the `quizController.js` file. This controller is responsible for generating quizzes using AI, serving them to users, and generating career recommendations based on user answers.

## 📂 File Location
`Server/controllers/quizController.js`

## 🛠 Dependencies
- **Mongoose Models**: `Quiz`, `Recommendation` (for database operations).
- **PythonShell**: Used to execute Python scripts for AI processing (`generate_questions.py`, `get_recommendations.py`).
- **Axios**: (Imported but currently unused in the main logic).

---

## 1. `startQuiz` Function
**Purpose**: Generates a new quiz using AI and saves it to the database.

### Step-by-Step Flow:
1.  **Define Prompt**: A hardcoded string is created instructing the AI to "Play a quiz with me" and asking for 10 questions in a specific JSON format.
2.  **Initialize Python Shell**:
    -   Creates a new instance of `PythonShell` pointing to `./scripts/generate_questions.py`.
3.  **Send Prompt**:
    -   The prompt string is sent to the Python script via standard input (`stdin`).
4.  **Receive & Parse Response**:
    -   Listens for a `message` event from the Python script.
    -   **Double Parsing**: The response is parsed twice (`JSON.parse(JSON.parse(message))`).
        -   *Reason*: The Python script likely output a stringified JSON string, so the first parse unescapes the string, and the second parse converts it to a JS Object.
5.  **Save to Database**:
    -   A new `Quiz` document is created using the parsed questions.
    -   `await newQuiz.save()` commits it to MongoDB.
6.  **Send Response**: Returns a `201 Created` status with the `quizId` and the questions.

---

## 2. `getQuiz` Function
**Purpose**: Retrieves the most recently created quiz.

### Step-by-Step Flow:
1.  **Query Database**:
    -   `Quiz.findOne().sort({ createdAt: -1 })`: Finds the single newest document based on the timestamp.
2.  **Validation**: Checks if a quiz exists. Returns `404` if not.
3.  **Send Response**: Returns `200 OK` with the quiz object.

---

## 3. `submitAnswers` Function
**Purpose**: Accepts user answers, calculates career recommendations via AI, and saves the result.

### Step-by-Step Flow:
1.  **Receive Input**: Extracts `answers` from `req.body`.
2.  **Fetch Latest Quiz**:
    -   `Quiz.findOne().sort({ createdAt: -1 })`: *Critical Logic Note*: It assumes the user is answering the absolute latest quiz created on the server.
3.  **Prepare Payload**:
    -   Constructs an object containing both the original `questions` (from DB) and the user's `answers`.
    -   `{ questions: [...], answers: [...] }`
4.  **Get Recommendations (AI)**:
    -   Calls the helper function `getRecommendations(answerPayload)`.
5.  **Parse & Save Recommendation**:
    -   Receives JSON output from the Python script.
    -   Creates a new `Recommendation` document linked to the `quizId`.
    -   Maps the AI response to the Mongoose schema (`field`, `percent_interest`, `description`).
    -   `await recommendation.save()`.
6.  **Send Response**: Returns `200 OK` with the calculated recommendations.

---

## 4. `getRecommendations` (Helper)
**Purpose**: Bridges Node.js and the Python recommendation script.

### Step-by-Step Flow:
1.  **Initialize Python Shell**: Points to `./scripts/get_recommendations.py`.
2.  **Send Payload**: Converts the input object (questions + answers) to a JSON string and sends it to Python.
3.  **Process Output**:
    -   Listens for the script's output.
    -   Parses the JSON string returned by Python.
4.  **Error Handling**: Catches parsing errors or script execution errors and rejects the Promise.

---

## 5. `getLatestRecommendation` Function
**Purpose**: Retrieves the most recently generated recommendation.

### Step-by-Step Flow:
1.  **Query Database**: `Recommendation.findOne().sort({ createdAt: -1 })`.
2.  **Return Data**: Sends the recommendation object to the client.

