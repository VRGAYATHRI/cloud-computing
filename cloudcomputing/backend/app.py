import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from utils.blob_storage import upload_to_blob
from utils.doc_intelligence import extract_text_from_resume
from utils.openai_processor import analyze_resume_text
from utils.database import save_analysis_to_db
from werkzeug.utils import secure_filename
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app) # Enable CORS for frontend integration

# Configuration
ALLOWED_EXTENSIONS = {'pdf', 'docx'}
MAX_CONTENT_LENGTH = 16 * 1024 * 1024 # 16MB limit

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/analyze', methods=['POST'])
def analyze_resume():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    
    if file and allowed_file(file.filename):
        try:
            filename = secure_filename(file.filename)
            file_data = file.read()
            
            # 1. Upload to Azure Blob Storage
            print(f"Uploading {filename} to Blob Storage...")
            blob_url = upload_to_blob(file_data, filename)
            
            # 2. Extract text using Azure AI Document Intelligence
            print("Extracting text from resume...")
            # We reset file pointer if needed, but we already have file_data
            extracted_text = extract_text_from_resume(file_data=file_data)
            
            # 3. Analyze with Azure OpenAI
            print("Analyzing text with OpenAI...")
            analysis_results = analyze_resume_text(extracted_text)
            
            # 4. Save metadata to Azure SQL Database
            print("Saving results to database...")
            save_analysis_to_db(filename, analysis_results)
            
            return jsonify({
                "message": "Analysis completed successfully",
                "blob_url": blob_url,
                "analysis": analysis_results
            }), 200
            
        except Exception as e:
            print(f"Error during analysis: {str(e)}")
            return jsonify({"error": str(e)}), 500
    else:
        return jsonify({"error": "Invalid file type. Only PDF and DOCX are allowed."}), 400

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy"}), 200

if __name__ == '__main__':
    # Use environment port for deployment (e.g. Azure App Service)
    port = int(os.environ.get("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
