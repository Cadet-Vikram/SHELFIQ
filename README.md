# 🧠 ShelfIQ — AI-Powered Retail Intelligence Platform

**ShelfIQ** is an intelligent retail operations and customer engagement platform built for the **AMD Slingshot Promptathon**. It leverages the power of **Google Gemini AI** to transform traditional retail into a data-driven, personalized experience.

## ✨ Key Features

1.  **AI Product Recommendations**: Personalized cross-sell and upsell suggestions based on customer purchase history and segments using Llama 3 reasoning.
2.  **Predictive Demand Forecasting**: Groq-powered analysis of historical sales to predict future demand and inventory needs with sub-second latency.
3.  **Customer Sentiment Radar**: Real-time sentiment analysis of reviews to extract actionable insights for operations.
4.  **Smart Inventory Alerts**: Automated detection of critical stock levels and overstocking with AI-driven replenishment recommendations.
5.  **AI Shopping Assistant**: A conversational interface that helps customers find products, suggest pairings, and handles FAQs.

## 🚀 Tech Stack

*   **Frontend**: React 19, Vite, Recharts (Visualizations), Framer Motion (Animations), Lucide Icons.
*   **Backend**: FastAPI (Python), Groq SDK (Llama 3.3).
*   **Deployment**: Google Cloud Run (Containerized).

## 🛠️ Local Development

### 1. Backend Setup
```bash
# Set your Groq API Key in .env
# GROQ_API_KEY=your_api_key_here

# Install dependencies
pip install -r requirements.txt

# Run FastAPI
python -m app.main
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## ☁️ Deployment to Cloud Run

This project is ready for one-click deployment to Google Cloud Run.

```bash
# 1. Build the image
gcloud builds submit --tag gcr.io/[PROJECT_ID]/shelfiq

# 2. Deploy to Cloud Run
gcloud run deploy shelfiq \
  --image gcr.io/[PROJECT_ID]/shelfiq \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars="GEMINI_API_KEY=your_actual_key_here"
```

## 🧠 AI Integration

ShelfIQ uses **Groq (Llama 3.3 70B)** for:
*   **Reasoning**: Deciding why a product fits a customer's profile.
*   **Prediction**: Forecasting demand based on noisy historical sales data.
*   **NLP**: Processing unstructured customer reviews and managing a stateful chat conversation with extreme speed.

---
Built with ❤️ for the AMD Slingshot Promptathon.
