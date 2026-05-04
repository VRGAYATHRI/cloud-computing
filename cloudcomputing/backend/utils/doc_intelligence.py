import os
from azure.ai.documentintelligence import DocumentIntelligenceClient
from azure.core.credentials import AzureKeyCredential
from dotenv import load_dotenv

load_dotenv()

ENDPOINT = os.getenv("AZURE_DOC_INTEL_ENDPOINT")
KEY = os.getenv("AZURE_DOC_INTEL_KEY")

def extract_text_from_resume(file_path=None, file_data=None):
    """
    Extracts text content from a resume using Azure AI Document Intelligence.
    Can accept either a file path or file data (bytes).
    """
    if not ENDPOINT or not KEY:
        raise ValueError("Azure Document Intelligence credentials are missing. Please set AZURE_DOC_INTEL_ENDPOINT and AZURE_DOC_INTEL_KEY in your .env file.")
        
    try:
        client = DocumentIntelligenceClient(endpoint=ENDPOINT, credential=AzureKeyCredential(KEY))
        
        if file_data:
            poller = client.begin_analyze_document("prebuilt-read", body=file_data, content_type="application/octet-stream")
        else:
            with open(file_path, "rb") as f:
                poller = client.begin_analyze_document("prebuilt-read", body=f, content_type="application/octet-stream")
        
        result = poller.result()
        
        extracted_text = ""
        for page in result.pages:
            for line in page.lines:
                extracted_text += line.content + "\n"
                
        return extracted_text
    except Exception as e:
        print(f"Error in Document Intelligence: {e}")
        raise e
