# DataGuard AI 🛡️

DataGuard AI is an intelligent data monitoring and security system. It analyzes user activity logs to detect anomalous behaviors, assigns risk scores, provides smart security recommendations, and features a simulated proactive auto-lockdown protocol.

This project was built to demonstrate full-stack development, AI/heuristic anomaly detection, and modern UI design.

## Features ✨

*   **Intelligent Log Analysis:** Evaluates metrics like massive data downloads and off-hours access.
*   **Dynamic Threat Scoring:** Calculates an active threat level based on the severity and frequency of anomalies.
*   **Smart Recommendations:** Suggests actionable security improvements (e.g., implementing rate limiting, enforcing 2FA).
*   **Proactive Defense Simulator:** A highly interactive "Engage Lockdown" feature that simulates severing unauthorized connections during critical threats.
*   **Futuristic Dashboard:** A sleek, dark-themed UI built with HTML, CSS, and JavaScript.

## Tech Stack 💻

*   **Frontend:** HTML5, CSS3 (Vanilla), JavaScript, FontAwesome Icons.
*   **Backend:** Node.js, Express.js.
*   **Data Storage:** Local JSON file simulation (`data/logs.json`).

## How to Run Locally 🏃‍♂️

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/DataGuard_AI.git
    cd DataGuard_AI
    ```

2.  **Install Dependencies:**
    Make sure you have [Node.js](https://nodejs.org/) installed, then run:
    ```bash
    npm install
    ```

3.  **Start the Server:**
    ```bash
    node server.js
    ```

4.  **View the Dashboard:**
    Open your browser and navigate to `http://localhost:3000`.

## Project Structure 📁

```text
DataGuard_AI/
│
├── public/                 # Frontend Files
│   ├── index.html          # Main Dashboard UI
│   ├── style.css           # Modern, animated dark theme styles
│   └── script.js           # Frontend logic (fetching data, updating UI)
│
├── data/                   # Simulated Database
│   └── logs.json           # Sample dataset containing user activities
│
├── server.js               # Node.js Express Backend API
├── ai_engine.js            # Logic for anomaly detection and risk scoring
└── package.json            # Project dependencies
```

## Future Enhancements 🚀

*   Integrate a real database (MongoDB / Firebase).
*   Add a live authentication system (JWT).
*   Implement real Machine Learning models (like Isolation Forests) for advanced anomaly detection instead of statistical thresholds.

---
*Developed as a portfolio project.*
