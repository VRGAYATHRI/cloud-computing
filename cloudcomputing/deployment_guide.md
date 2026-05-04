# Deployment Guide: AI Resume Analyzer on Azure

This guide explains how to deploy the AI Resume Analyzer to Azure.

## Prerequisites
- An active Azure Subscription.
- [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli) installed.
- [Node.js](https://nodejs.org/) and [Python](https://www.python.org/) installed locally.

---

## 1. Backend Deployment (Azure App Service)

### Step 1: Create Azure Resources
1. **Azure Storage Account**: Create a container named `resumes`.
2. **Azure AI Document Intelligence**: Note the endpoint and key.
3. **Azure OpenAI Service**: Deploy a model (e.g., `gpt-4` or `gpt-35-turbo`) and note the endpoint, key, and deployment name.
4. **Azure SQL Database**: Create a database and run the `schema.sql` script.

### Step 2: Create App Service
1. Create a new **Web App** in the Azure Portal.
2. Select **Python 3.x** as the runtime stack.
3. Choose **Linux** as the operating system.

### Step 3: Configure Environment Variables
In the Azure Portal, go to your Web App -> **Configuration** -> **Application Settings** and add all variables from the `.env` file.

### Step 4: Deploy Code
You can deploy using Git:
```bash
az webapp up --name <your-app-name> --resource-group <your-resource-group> --runtime "PYTHON:3.9"
```

---

## 2. Frontend Deployment (Azure Static Web Apps)

### Step 1: Build the Project
Locally, in the `frontend` folder:
```bash
npm install
npm run build
```
This creates a `dist` folder.

### Step 2: Deploy to Azure Static Web Apps
1. In the Azure Portal, create a new **Static Web App**.
2. Select **Other** as the deployment source if not using GitHub.
3. If using the Azure CLI:
```bash
# Requires the SWA CLI: npm install -g @azure/static-web-apps-cli
swa deploy ./dist --env production --app-name <your-swa-name>
```

Alternatively, push your code to **GitHub** and connect it to Azure Static Web Apps for automatic CI/CD.

---

## 3. Post-Deployment
- Ensure **CORS** is configured in the Backend App Service to allow requests from your Frontend URL.
- Update the API URL in `frontend/src/pages/Upload.jsx` to point to your deployed Backend URL.
