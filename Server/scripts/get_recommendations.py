from meta_ai_api import MetaAI
import json
import sys

ai = MetaAI()

try:
    # Get input from stdin
    input_data = sys.stdin.read()
    if not input_data:
        raise ValueError("No input data received")
        
    data = json.loads(input_data)

    # Extract questions and responses
    # improved flexibility to handle 'questions' or 'question' and 'answers' or 'response'
    questions = data.get('questions') or data.get('question')
    answers = data.get('answers') or data.get('response')

    if not questions or not answers:
        print(json.dumps({"error": "Missing questions or answers in input"}))
        sys.exit(1)

    # Construct the prompt for recommendations
    recommendation_prompt = (
        "(Give me recommendations based on this quiz) "
        f"{json.dumps({'questions': questions, 'answers': answers})}. "
        "Based on this data, recommend fields of interest in a structured JSON format with an array named 'recommended_fields'. "
        "Each object inside 'recommended_fields' MUST contain: "
        "1. 'field': The name of the recommended field. "
        "2. 'percent_interest': An estimated percentage (0-100) of user interest. "
        "3. 'description': A brief description of why this field fits the user. "
        "Provide an overall recommendation based on the quiz results. "
        "Example output format: "
        "{\"recommended_fields\": [{\"field\": \"Data Analyst\", \"percent_interest\": 85, \"description\": \"...\"}, ...]}. "
        "Return ONLY the JSON. Avoid any extra comments."
    )

    # Get response
    response = ai.prompt(message=recommendation_prompt)

    # Clean the response (sometimes AI adds markdown code blocks)
    message_content = response.get("message", "")
    if "```json" in message_content:
        message_content = message_content.split("```json")[1].split("```")[0].strip()
    elif "```" in message_content:
        message_content = message_content.split("```")[1].split("```")[0].strip()
    
    # Parse the response
    recommended_fields = json.loads(message_content)

    # Check validity
    if "recommended_fields" in recommended_fields and isinstance(recommended_fields["recommended_fields"], list):
        print(json.dumps(recommended_fields))
    else:
        # Fallback empty structure
        print(json.dumps({"recommended_fields": []}))

except Exception as e:
    # Handle errors gracefully so node doesn't crash on parse
    print(json.dumps({"recommended_fields": [], "error": str(e)}))

