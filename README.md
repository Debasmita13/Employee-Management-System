# Employee Management System (EMS)

A modern, complete, and responsive Employee Management System designed to demonstrate DevOps Culture and Practices. The project showcases an enterprise-grade administration dashboard with Local Storage persistence, interactive data metrics utilizing Chart.js, and a fully animated DevOps CI/CD pipeline simulator.

---

## 🚀 Recommended Workspace Setup

To work with this project directly in your editor workspace, please set the project directory as your active workspace:
- **Workspace Path:** `C:\Users\sahoo\OneDrive\Desktop\IARE\IV sem\devops\external\Employee-Management-System
---

## 🛠️ Technology Stack

- **Frontend Structure:** HTML5
- **Visual Design:** CSS3 (Vanilla Custom Styles with Glassmorphism, Responsive Grid/Flexbox Layouts, Dark Theme inspired by GitHub and Azure DevOps)
- **Application Logic:** Vanilla ES6 Javascript (Modular files)
- **Data Persistence:** Web Storage API (Local Storage & Session Storage)
- **Icon Set:** Font Awesome (v6 CDN integration)
- **Visual Charts:** Chart.js (v4 CDN integration)
- **Deployment & Containerization:** Docker (Alpine Nginx configuration)
- **Continuous Integration:** GitHub Actions Workflow (.github/workflows/ci.yml)

---

## 📂 Project Structure

```
Employee-Management-System/
├── index.html                     # Login Page (admin / admin123)
├── dashboard.html                 # Stats Counters, Chart.js overview, Activities Logs
├── employees.html                 # Employee grid directory with search, filters & sort
├── addemployee.html               # Add/Edit employee form with real-time validation
├── reports.html                   # Payroll aggregates & four analytical reports
├── devops.html                    # DevOps Hub & CI/CD visual workflow pipeline simulator
├── css/
│   └── style.css                  # Design system variables, dark themes, and keyframes
├── js/
│   ├── login.js                   # Authentication hooks and password visibility control
│   ├── employee.js                # Local Storage CRUD wrapper, layouts and auth guards
│   ├── dashboard.js               # Performance metric loaders and Chart.js settings
│   ├── reports.js                 # Reports data generator and Chart.js drawing
│   └── devops.js                  # Pipeline state sequencer and live stream log writer
├── Dockerfile                     # Lightweight Alpine-Nginx package containerizer
├── .gitignore                     # Git tracking excludes
└── .github/
    └── workflows/
        └── ci.yml                 # GitHub Actions pipeline definitions
```

---

## ⚙️ How to Run Locally

### Option 1: Direct File Execution (Zero Setup)
Simply open the `index.html` file inside any modern browser (Chrome, Edge, Firefox, or Safari). Because all scripts and data persistence use browser APIs and CDNs, the application works fully offline without any server configuration!

### Option 2: Docker Container Execution
To package and run the application as an isolated container:

1. **Build the Docker Image:**
   ```bash
   docker build -t ems-app:latest .
   ```

2. **Run the Container Instance:**
   ```bash
   docker run -d -p 8080:80 --name ems-container ems-app:latest
   ```

3. **Access the application:**
   Open your browser and navigate to `http://localhost:8080`.

---

## 🔐 Credentials (Default)

- **Username:** `admin`
- **Password:** `admin123`

---

## ♾️ DevOps Pipeline Simulation Stages

The **DevOps Hub** page contains an interactive pipeline model that simulates a professional continuous deployment workflow:

1. **Developer:** Adjustments committed locally.
2. **Local Git:** Repository indexing, file staging, and commit hashing.
3. **GitHub Repo:** Handshake authentication and code pushing.
4. **CI Runner (GitHub Actions):** environment provisioning, static code linting, unit testing, and compilation.
5. **Docker Registry:** Image building from Dockerfile and registry pushing.
6. **Deployment:** Production webhook execution, health checks, and container swap.
