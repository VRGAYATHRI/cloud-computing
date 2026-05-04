# AI Resume Analyzer: Cloud Computing Project Report

## 1 Introduction
### 1.1 Problem Statement
In the modern job market, HR departments and recruitment agencies receive thousands of resumes for a single job opening. Manually screening these documents is time-consuming, prone to human error, and inconsistent. Traditional Keyword-based Applicant Tracking Systems (ATS) often fail to understand the context of a candidate's experience, leading to the rejection of qualified candidates. There is a critical need for an intelligent system that can not only parse various document formats (PDF, Word) but also understand the professional context and provide structured insights using Generative AI.

### 1.2 Objective of the Project
The primary objective of this project is to develop a cloud-native **AI Resume Analyzer** that:
- Automates the extraction of text and structured data from resumes using Azure AI.
- Leverages Large Language Models (LLMs) to analyze candidate skills, experience, and suitability.
- Provides a centralized dashboard for recruiters to visualize and filter candidate data.
- Ensures high availability, scalability, and security using modern Cloud and DevOps practices.

### 1.3 Scope and Boundaries
**Scope:**
- Development of a React-based frontend for file uploads and data visualization.
- Implementation of a Python Flask backend to orchestrate AI services.
- Integration with Azure AI Document Intelligence for OCR and text extraction.
- Integration with Azure OpenAI for semantic analysis.
- Cloud deployment using Azure App Service/AKS and Azure SQL.

**Boundaries:**
- The system currently supports PDF and DOCX formats.
- Analysis is limited to professional summaries and skill extraction; it does not perform background checks.

### 1.4 Stakeholders and End Users
- **Recruiters/HR Managers:** Primary users who upload resumes and review analysis.
- **Job Seekers:** Indirect users whose resumes are processed by the system.
- **System Administrators:** Responsible for maintaining the cloud infrastructure and monitoring performance.

### 1.5 Technologies Used
- **Frontend:** React.js, Vite, Vanilla CSS.
- **Backend:** Python, Flask, Azure SDKs.
- **Cloud Infrastructure:** Microsoft Azure (Blob Storage, SQL Database, App Service).
- **AI Services:** Azure AI Document Intelligence, Azure OpenAI Service.
- **DevOps:** Terraform (IaC), Docker (Containerization), GitHub Actions (CI/CD).
- **Monitoring:** Azure Monitor, Application Insights.

### 1.6 Organization of the Report
The report is organized into six main chapters:
1. **Introduction:** Overview and objectives.
2. **System Design:** Architecture and cloud mapping.
3. **DevOps Implementation:** CI/CD and Infrastructure-as-Code.
4. **Operations and Security:** Monitoring and RBAC.
5. **Results and Discussion:** Summary of findings and challenges.
6. **Conclusion:** Future scope and final thoughts.

---

## 2 System Design and Architecture
### 2.1 Requirement Summary
**Functional Requirements:**
- Users must be able to upload resumes in PDF/Word format.
- The system must extract text, contact info, and skills accurately.
- The system must provide a visual dashboard for data filtering.
- Data must be persisted in a secure database.

**Non-Functional Requirements:**
- **Scalability:** Handle multiple concurrent uploads.
- **Availability:** 99.9% uptime using Azure's global infrastructure.
- **Security:** Encrypted data storage and secure API communication.

### 2.2 Proposed Solution Overview
The solution follows a microservices-ready architecture where the frontend and backend are decoupled. Resumes are stored in **Azure Blob Storage**, metadata and analyzed results are stored in **Azure SQL**, and the heavy lifting of extraction and analysis is offloaded to **Azure AI services**.

### 2.3 Cloud Deployment Strategy
A **Platform-as-a-Service (PaaS)** approach was initially adopted for the MVP using Azure App Service, with a roadmap to migrate to **Azure Kubernetes Service (AKS)** for better container orchestration and auto-scaling during peak recruitment cycles.

### 2.4 Infrastructure Requirements
- **Compute:** Azure App Service (B1 Tier) or AKS Cluster.
- **Storage:** Azure Storage Account (LRS) for blob storage.
- **Database:** Azure SQL Database (DTU-based or Serverless).
- **Networking:** Azure VNet for secure communication between services.

### 2.5 Azure Services Mapping and Justification
- **Azure Blob Storage:** Chosen for its durability and cost-effectiveness in storing unstructured file data.
- **Azure AI Document Intelligence:** Selected for its superior OCR capabilities and ability to handle complex resume layouts.
- **Azure OpenAI:** Provides the "reasoning" layer to convert raw text into structured JSON profiles.
- **Azure SQL:** Offers a relational structure for complex querying of candidate skills and experience.

---

## 3 DevOps Implementation
### 3.1 Continuous Integration and Deployment (CI/CD) Setup
Using **GitHub Actions**, the project implements an automated pipeline:
- **CI:** On every push, the backend runs unit tests and the frontend runs build checks.
- **CD:** Successful builds are containerized and deployed to Azure Web Apps or AKS.

### 3.2 Terraform Infrastructure-as-Code (IaC)
Terraform is used to define the entire Azure environment:
- `main.tf`: Defines the resource group, storage account, and SQL server.
- `cognitive_services.tf`: Provisions Azure OpenAI and Document Intelligence.
- This ensures environmental consistency and prevents "configuration drift."

### 3.3 Containerization Strategy (Docker)
The application is containerized using multi-stage Docker builds:
- **Backend Image:** Python 3.9 base, installs requirements, and exposes port 5000.
- **Frontend Image:** Node.js base for building, Nginx for serving static assets.
This allows the app to run identically on a developer's machine and in the cloud.

### 3.4 Kubernetes Orchestration (AKS Deployment, Scaling)
For production, the Docker images are pushed to **Azure Container Registry (ACR)** and deployed to **AKS**:
- **Horizontal Pod Autoscaler (HPA):** Automatically scales the backend pods based on CPU/Memory usage.
- **Ingress Controller:** Manages external access to the services via a single IP.

### 3.5 GenAI Integration and Azure AI Service Mapping
The core value proposition lies in the GenAI layer. The backend sends extracted text to the `gpt-4` model with a system prompt: *"Extract professional skills, years of experience, and a suitability score from the following resume text."* The result is a clean JSON object stored in the database.

---

## 4 Cloud Operations and Security
### 4.1 DevSecOps Integration
- **CodeQL:** Scans the repository for vulnerabilities (e.g., SQL injection, hardcoded secrets).
- **Azure Key Vault:** Used to store sensitive information like `AZURE_OPENAI_KEY` rather than hardcoding them in `.env` files.

### 4.2 Monitoring and Observability
- **Azure Monitor:** Tracks the health of the infrastructure.
- **App Insights:** Provides deep-dive telemetry for the Flask application, tracking request latency and AI service failures.

### 4.3 Access Control (RBAC Overview)
Role-Based Access Control (RBAC) is implemented via Azure AD (Entra ID):
- **Contributor:** For developers to update resources.
- **Reader:** For stakeholders to view monitoring dashboards.
- **Managed Identity:** Allows the App Service to access Blob Storage without needing a connection string.

### 4.4 Blue–Green Deployment & Disaster Recovery
- **Blue-Green Deployment:** Using Azure App Service "Deployment Slots" to test new versions in a staging environment before swapping to production.
- **DR Plan:** Geo-Redundant Storage (GRS) for resumes and automated daily backups for the SQL database.

---

## 5 Results and Discussion
### 5.1 Implementation Summary
The project successfully delivered an end-to-end pipeline. Users can upload a resume and see a structured "Candidate Profile" within 10-15 seconds. The integration of Azure AI Document Intelligence significantly reduced extraction errors compared to open-source libraries like PyPDF2.

### 5.2 Challenges Faced and Resolutions
- **Large File Handling:** High-resolution PDFs caused timeouts. *Resolution:* Implemented asynchronous processing using task queues.
- **Prompt Sensitivity:** Initial AI results were inconsistent. *Resolution:* Refined system prompts and used Few-Shot prompting.

### 5.3 Performance or Cost Observations
- **Cost:** Azure OpenAI is the most significant cost driver. Implementing caching for identical resumes helped reduce costs.
- **Performance:** Document extraction takes ~3s, while LLM analysis takes ~5-7s.

### 5.4 Key Learnings and Team Contributions
- Gained hands-on experience with Azure's AI ecosystem.
- Understood the importance of IaC in maintaining cloud environments.
- Team members contributed to Frontend (React), Backend (Flask/AI), and DevOps (Terraform/Docker).

---

## 6 Conclusion and Future Enhancement
### 6.1 Conclusion
The AI Resume Analyzer demonstrates how cloud-native AI services can solve real-world business problems. By combining robust infrastructure with Generative AI, we have created a tool that enhances recruiter productivity and ensures a fairer screening process.

### 6.2 Future Scope
- **Bias Mitigation:** Implementing algorithms to anonymize resumes during the first screening phase.
- **Multi-lingual Support:** Expanding the analyzer to support resumes in Spanish, French, and German.
- **Interview Question Generation:** Automatically generating personalized interview questions based on the resume analysis.

---

## References
1. Microsoft Azure Documentation: [Azure AI Services](https://learn.microsoft.com/en-us/azure/ai-services/)
2. OpenAI Documentation: [API Reference](https://platform.openai.com/docs/)
3. Terraform by HashiCorp: [Azure Provider](https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs)
4. React.js: [Official Documentation](https://reactjs.org/)

## Appendice
- API Documentation (Swagger/OpenAPI)
- Database Schema Diagram
- Sample Resume Analysis Result
