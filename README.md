# WallAnalyst AI 📈

A sophisticated financial dashboard for analyzing **Options Flow**, **Gamma Exposure (GEX)**, and **Call/Put Walls** using Black-Scholes logic visualizations.

![App Screenshot](https://via.placeholder.com/800x400.png?text=WallAnalyst+AI+Dashboard)

## 🚀 Features

- **Gamma Exposure Analysis:** Visualizes Total GEX and Zero Gamma levels.
- **Support/Resistance Walls:** dynamic detection of Call and Put walls based on Open Interest.
- **Signal Detection:** Algorithmic detection of "Strong Long" and "Strong Short" signals based on GEX/Sentiment confluence.
- **Multi-Asset Support:** Indices (SPX, NDX), Crypto (BTC, ETH), and Commodities (Gold, Oil).
- **Responsive UI:** Built with React, TailwindCSS, and Lucide Icons.

## ⚠️ Data Source (Simulation Mode)

**Note:** Calculating real-time GEX requires processing entire option chains (thousands of strikes) and running Black-Scholes models, which requires a heavy backend and paid data feeds (e.g., Polygon.io, Tradier).

To ensure this demo is responsive and publicly viewable without API costs, this project currently runs in **High-Fidelity Simulation Mode**. It generates realistic market scenarios based on current market context configurations defined in `services/api.ts`.

## 🛠️ Tech Stack

- **Frontend:** React 19 (TypeScript)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Charts:** Recharts
- **Build Tool:** Vite

## 📦 Installation

1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/wall-analyst-ai.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run locally:
   ```bash
   npm run dev
   ```

## 🚢 Deployment

This project is configured to be deployed easily on **Vercel**, **Netlify**, or **GitHub Pages**.

Build the project:
```bash
npm run build
```
