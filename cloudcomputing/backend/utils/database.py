import os
import pyodbc
from dotenv import load_dotenv

load_dotenv()

SERVER = os.getenv("DB_SERVER")
DATABASE = os.getenv("DB_DATABASE")
USERNAME = os.getenv("DB_USERNAME")
PASSWORD = os.getenv("DB_PASSWORD")
DRIVER = os.getenv("DB_DRIVER", "{ODBC Driver 17 for SQL Server}")

def get_db_connection():
    if not SERVER or not DATABASE or not USERNAME or not PASSWORD:
        raise ValueError("Database credentials are missing. Please set DB_SERVER, DB_DATABASE, DB_USERNAME, and DB_PASSWORD in your .env file.")
    conn_str = f'DRIVER={DRIVER};SERVER={SERVER};DATABASE={DATABASE};UID={USERNAME};PWD={PASSWORD}'
    return pyodbc.connect(conn_str)

def save_analysis_to_db(file_name, analysis_data):
    """
    Saves the resume analysis results to Azure SQL Database.
    """
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Flatten some fields for storage
        skills = ", ".join(analysis_data.get("skills", []))
        suggestions = ". ".join(analysis_data.get("improvement_suggestions", []))
        score = analysis_data.get("ats_score", 0)
        
        query = """
        INSERT INTO ResumeAnalysis (FileName, CandidateName, Email, ATSScore, Skills, Suggestions, UploadDate)
        VALUES (?, ?, ?, ?, ?, ?, GETDATE())
        """
        
        cursor.execute(query, (
            file_name,
            analysis_data.get("candidate_name"),
            analysis_data.get("email"),
            score,
            skills,
            suggestions
        ))
        
        conn.commit()
        cursor.close()
        conn.close()
    except Exception as e:
        print(f"Error saving to Database: {e}")
        # Note: We don't necessarily want to fail the whole request if DB storage fails, 
        # but for this app we'll let it propagate or log it.
        raise e
