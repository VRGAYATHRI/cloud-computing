import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

GEMINI_KEY = os.getenv("GOOGLE_GEMINI_KEY")

def analyze_resume_text(text):
    """
    Analyzes resume text using Google Gemini and returns structured JSON.
    """
    if not GEMINI_KEY:
        raise ValueError("Google Gemini API key is missing. Please set GOOGLE_GEMINI_KEY in your .env file.")
        
    try:
        genai.configure(api_key=GEMINI_KEY)
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        prompt = f"""
        Analyze the following resume text and provide a structured JSON response.
        Extract the following fields:
        - candidate_name
        - email
        - skills (list)
        - experience_summary
        - education_summary
        - ats_score (integer out of 100)
        - missing_skills (list)
        - improvement_suggestions (list)
        - matching_job_roles (list)
        - interview_questions (list of at least 5 questions)

        Resume Text:
        {text}

        IMPORTANT: Response must be ONLY the JSON object, no markdown formatting, no backticks.
        """
        
        response = model.generate_content(prompt)
        
        # Clean the response text to ensure it's valid JSON
        if response.text is None:
            raise ValueError("API returned empty response")
        
        content = response.text.strip()
        if content.startswith('```json'):
            content = content[7:-3].strip()
        elif content.startswith('```'):
            content = content[3:-3].strip()
            
        return json.loads(content)
    except Exception as e:
        print(f"Error in Gemini Processing: {e}")
        raise e
