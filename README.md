src/
npm install
npm run dev
npm run build

# HelloBooks AI – Logistics Accounting Extension

## Front-End Developer Internship Assignment

---

## 📌 Project Overview
This project is a customized front-end evolution of the HelloBooks MVP, specifically re-engineered for the Logistics and Fleet Management industry. While the base MVP provides excellent general accounting, the Logistics vertical requires deeper integration between operational data (routes/fuel) and financial reporting.

---

## 🚀 Key Industry Customizations

- **Route Profitability Analysis:**
	- Breaks down margins by specific shipping lanes (e.g., Jharkhand to Delhi), allowing managers to identify loss-making routes.
- **AI-Powered Freight Audit:**
	- Dedicated "AI Auditor" UI that flags discrepancies between carrier-submitted invoices and real-world truck data (Fuel logs & GPS).
- **Operational KPIs:**
	- Replaced generic metrics with Logistics-specific indicators:
		- Avg. Fuel Cost per Mile
		- Carrier Settlement Accuracy
		- Fleet Asset Utilization
- **Logistics-First UI:**
	- High-density, professional "Industrial Blue" theme designed for operational managers who need to monitor high-volume transactions.

---

## 🤖 AI & Automation Proposals

My design proposes three core AI integrations for the HelloBooks engine:

- **Smart Categorization:** Auto-tagging expenses into logistics-specific buckets like Line-haul, Last-mile, and Fleet Maintenance.
- **Predictive Invoicing:** Using historical route volatility and fuel price trends to suggest optimal freight rates.
- **Chatbot Input for Drivers:** A voice-to-ledger feature where drivers can narrate toll or fuel expenses, which the AI then audits against the digital Bill of Lading (BOL).

---

## 🛠️ Tech Stack

- **Framework:** React 19 (Vite)
- **Styling:** Tailwind CSS (Custom Industrial Palette)
- **Icons:** Lucide-React
- **Data Visualization:** Recharts (Responsive Bar Analytics)
- **State Management:** Functional Components & Hooks

---

## 📁 Project Structure

```plaintext
src/
├── components/
│   ├── DashboardLayout.jsx   # The main industry-specific shell
│   ├── MetricCards.jsx       # Logistics KPIs (Fuel/Fleet/Audit)
│   ├── ProfitChart.jsx       # Route-based profitability visualization
│   └── SettlementTable.jsx   # AI-powered carrier audit feed
├── App.jsx                   # Entry point
└── index.css                 # Tailwind directives & custom scrollbars
```

---

## ⚙️ Setup & Installation

1. **Clone the project and navigate to the directory:**
	 ```bash
	 git clone <repo-url>
	 cd hellobooks-logistics
	 ```

2. **Install dependencies:**
	 ```bash
	 npm install
	 ```

3. **Run the development server:**
	 ```bash
	 npm run dev
	 ```

4. **Build for production:**
	 ```bash
	 npm run build
	 ```