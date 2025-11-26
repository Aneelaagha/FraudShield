FraudShield is a mini fintech fraud-scoring engine that analyzes card transactions, assigns risk scores, logs results, and displays recent evaluations in a clean UI.
It includes a Java Spring Boot backend, H2 database, and a React + Vite frontend, both fully deployed on Render.

🔗 Live App: https://fraudshield-1-3h3r.onrender.com
| Layer                      | Technologies                                                                          | Purpose                                                         |
| -------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 🎨 **Frontend**            | <img src="https://skillicons.dev/icons?i=react,vite,js,html,css" height="40" />       | UI, transaction form, API integration, recent evaluations table |
| ⚙️ **Backend**             | <img src="https://skillicons.dev/icons?i=java,spring" height="40" />                  | Fraud scoring logic, REST API, validation                       |
| 🗄️ **Database**           | <img src="https://skillicons.dev/icons?i=mysql" height="40" /> *(using H2 in-memory)* | Stores evaluated transaction history                            |
| 🚀 **DevOps / Deployment** | <img src="https://skillicons.dev/icons?i=docker,render,github" height="40" />         | Docker backend deploy, static frontend deploy                   |
| 🛠️ **Other Tools**        | <img src="https://skillicons.dev/icons?i=postman,git" height="40" />                  | API testing, version control                                    |

🗂 Recent Transactions Dashboard

Each evaluation is stored in a database and displayed on the frontend:

Amount

Merchant

Location

Last 4 digits

Risk score + level
