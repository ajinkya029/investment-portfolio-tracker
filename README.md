# 📈 Investment Portfolio Tracker

<p align="center">
  A modern, responsive investment portfolio dashboard built with React and Vite.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/CSS3-Responsive-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Lucide-Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white" alt="Lucide" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Completed-22C55E?style=flat-square" alt="Status" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="License" />
</p>

---

## 📸 Screenshots

![Investment Portfolio Tracker Desktop Dashboard](./dashboard.png)


---

## ✨ Features

- 📊 **Portfolio Overview** — total portfolio value, invested capital, total return, and daily change
- 📈 **Performance Chart** — visual portfolio growth over time
- 🥧 **Asset Allocation** — sector-based allocation visualization
- 💼 **Holdings Management** — view all stocks, ETFs, and other assets
- 🔍 **Search Holdings** — quickly filter holdings by symbol, company, or sector
- ➕ **Add Investments** — add new investments through a modal form
- 🗑️ **Remove Investments** — remove positions from the portfolio
- 🧾 **Recent Transactions** — display recent portfolio activity
- 💡 **Portfolio Insights** — surface diversification and concentration information
- 🔔 **Alerts UI** — dashboard-ready alert navigation
- 📱 **Responsive Design** — optimized for desktop, tablet, and mobile screens
- 🌙 **Modern Dark UI** — finance-focused dashboard aesthetic

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React** | UI development and component architecture |
| **Vite** | Development server and production build tooling |
| **JavaScript** | Application logic and state management |
| **CSS3** | Responsive layout and dashboard styling |
| **Lucide React** | UI icons |
| **SVG** | Portfolio charts and visualizations |

---

## 📁 Project Structure

```text
investment-portfolio-tracker/
│
├── dashboard.png
│
├── src/
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/investment-portfolio-tracker.git
cd investment-portfolio-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL displayed by Vite, normally:

```text
http://localhost:5173
```

---

## 📦 Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🧮 Portfolio Calculations

The dashboard calculates portfolio metrics from the holdings stored in React state.

### Market Value

```text
Market Value = Shares × Current Price
```

### Invested Capital

```text
Invested Capital = Shares × Average Cost
```

### Total Return

```text
Total Return = Market Value − Invested Capital
```

### Return Percentage

```text
Return % = (Current Price − Average Cost) / Average Cost × 100
```

---

## 🎨 UI Highlights

The dashboard uses:

- Dark navy background
- Purple accent color
- Glass-like cards and subtle borders
- Responsive CSS Grid layouts
- Compact financial data tables
- Custom SVG portfolio visualization
- Mobile-friendly navigation

---

## 🔮 Future Improvements

Potential enhancements for a production version:

- Connect to a real stock market API
- Add authentication
- Persist portfolio data with a backend
- Add Firebase or MongoDB storage
- Add real-time market prices
- Add transaction history management
- Add dividend tracking
- Add profit/loss history
- Add portfolio comparison against indexes
- Add CSV import/export
- Add advanced analytics
- Add price alerts
- Add dark/light theme switching

---

## 📄 License

This project is available under the **MIT License**.

---

## 👨‍💻 Author

**Ajinkya Dhatrak**

Gihtub : ```https://github.com/ajinkya029```

Built with ❤️ using React and Vite.
