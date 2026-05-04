# Project Overview: AI Resume Analyzer

This document provides a comprehensive view of the AI Resume Analyzer project, detailing its structure, components, and workflow.

## 📂 Project Structure

```text
CLOUD COMPUTING/
├── backend/                # Python-based Backend
│   ├── app.py              # Main Flask Application API
│   ├── requirements.txt    # Python dependencies
│   ├── .env                # Environment configuration
│   └── utils/              # Logic & Integration modules
│       ├── blob_storage.py # Azure Blob Storage integration
│       ├── database.py     # SQL Database operations
│       ├── doc_intelligence.py # Azure Document Intelligence
│       └── openai_processor.py # OpenAI/Gemini Logic
├── frontend/               # React-based Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI elements (Header, Footer)
│   │   ├── pages/          # Main application views
│   │   │   ├── Home.jsx    # Landing page
│   │   │   ├── Upload.jsx  # Resume upload interface
│   │   │   └── Dashboard.jsx # Data visualization & analysis
│   │   ├── App.jsx         # Main App Routing
│   │   └── main.jsx        # Entry point
│   ├── vite.config.js      # Vite configuration
│   └── package.json        # Frontend dependencies
├── schema.sql              # Database table definitions
└── deployment_guide.md     # Deployment instructions
```

---

## 🛠️ Component Explanation

### 1. Backend (Python/Flask)
The backend acts as the orchestration layer, handling file processing and AI analysis.
- **`app.py`**: Exposes RESTful endpoints for the frontend to upload files and fetch analysis results.
- **`utils/doc_intelligence.py`**: Uses Azure AI Document Intelligence to extract raw text from PDF/Word resumes.
- **`utils/openai_processor.py`**: Sends the extracted text to OpenAI (or Gemini) to generate structured analysis (skills, experience, contact info).
- **`utils/blob_storage.py`**: Manages the storage of uploaded resume files in Azure.
- **`utils/database.py`**: Handles CRUD operations for storing processed resume data in the SQL database.

### 2. Frontend (React/Vite)
A modern, responsive web interface built for speed and aesthetics.
- **`Upload.jsx`**: Provides a drag-and-drop area for users to submit resumes.
- **`Dashboard.jsx`**: Displays a list of processed resumes with filtering and visualization of extracted skills/scores.
- **`theme.js`**: Defines the visual style (colors, typography) to ensure a premium look.

### 3. Database (`schema.sql`)
Defines the `Resumes` table which stores:
- Basic info (Name, Email, Phone)
- Extracted Skills (stored as JSON/Text)
- AI Analysis (Summary, Career Suggestions)
- Metadata (Upload date, File URL)

---

## 🔄 End-to-End Workflow

1.  **Upload**: User uploads a resume via the React frontend.
2.  **Storage**: The file is sent to the backend and stored in **Azure Blob Storage**.
3.  **Extraction**: **Azure Document Intelligence** parses the file to extract text.
4.  **Analysis**: The text is processed by an **LLM (OpenAI/Gemini)** to identify key professional metrics.
5.  **Persistence**: The structured result is saved to the **SQL Database**.
6.  **Visualization**: The frontend fetches this data and displays it on the **Dashboard** for the user to review.
