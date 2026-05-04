import os
from azure.storage.blob import BlobServiceClient
from dotenv import load_dotenv

load_dotenv()

CONNECTION_STRING = os.getenv("AZURE_STORAGE_CONNECTION_STRING")
CONTAINER_NAME = os.getenv("AZURE_CONTAINER_NAME", "resumes")

def upload_to_blob(file_data, file_name):
    """
    Uploads a file to Azure Blob Storage.
    """
    if not CONNECTION_STRING:
        raise ValueError("Azure Storage connection string is missing. Please set AZURE_STORAGE_CONNECTION_STRING in your .env file.")
        
    try:
        blob_service_client = BlobServiceClient.from_connection_string(CONNECTION_STRING)
        container_client = blob_service_client.get_container_client(CONTAINER_NAME)
        
        # Create container if it doesn't exist
        if not container_client.exists():
            container_client.create_container()
            
        blob_client = blob_service_client.get_blob_client(container=CONTAINER_NAME, blob=file_name)
        blob_client.upload_blob(file_data, overwrite=True)
        
        return blob_client.url
    except Exception as e:
        print(f"Error uploading to Blob: {e}")
        raise e
