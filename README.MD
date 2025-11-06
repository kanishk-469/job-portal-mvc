# 💼 Easily Job Portal — Mini Project

A **Node.js-based Job Portal web application** built on the **MVC architecture pattern** that helps both **Job Seekers** and **Recruiters** interact seamlessly.
Users can browse job listings, apply for positions by uploading resumes, and recruiters can post new opportunities.

---

## 🚀 Features

### 👨‍💼 For Job Seekers

- Browse all available job listings.
- Upload and submit resumes directly.
- Receive feedback or notifications (future enhancement).

### 🏢 For Recruiters

- Post job openings.
- Manage job applications and candidate resumes.

### ⚙️ General Features

- **Session-based authentication** using `express-session`.
- **File uploads** handled securely via `multer`.
- **EJS templating engine** for dynamic HTML rendering.
- Centralized **error handling** for robust backend stability.
- Organized **MVC architecture** for scalability and clean separation of concerns.

---

## 🧱 Project Architecture (MVC Pattern)

```
MINI-PROJECT-EASILY-JOB-PORTAL-MVC/
├── Product_Requirement_Document/       # Project planning & documentation
├── public/
│   ├── css/                            # Frontend styling files (index.css, 404.css)
│   ├── images/                         # Static assets
│   └── uploads/                        # Uploaded resumes and files
├── src/
│   ├── Controllers/                    # Business logic and data handling
│   ├── error-handler/                  # Custom application errors
│   ├── middlewares/                    # Auth, file upload, and other middlewares
│   ├── Models/                         # Data schema and model logic
│   ├── Routes/                         # Express routers for modular APIs
│   └── Views/                          # EJS templates for UI rendering
├── .env                                # Environment variables
├── package.json                        # Project dependencies and metadata
├── server.js                           # Main server entry point
└── README.md                           # (You’re here)
```

---

## 🧰 Tech Stack

| Layer                  | Technology                |
| ---------------------- | ------------------------- |
| **Backend**            | Node.js, Express.js       |
| **Templating**         | EJS + Express EJS Layouts |
| **Session Management** | express-session           |
| **File Handling**      | Multer                    |
| **Security & Auth**    | bcrypt, jsonwebtoken      |
| **Environment Config** | dotenv                    |
| **Server Utility**     | nodemon                   |

---

## ⚙️ Setup and Installation

### Prerequisites

Make sure you have:

- **Node.js** (v16 or above)
- **npm** or **yarn**

### Installation Steps

```bash
# Clone the repository
git clone https://github.com/kanishk-469/job-portal-mvc.git

# Navigate into the folder
cd job-portal

# Install dependencies
npm install
```

### Run the Application

```bash
# Start the development server
npm start
```

By default, the server runs on:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## 🔑 Environment Variables

Create a `.env` file in your project root and include:

```
PORT=8080
SESSION_SECRET=your_secret_key_here
```

---

## 🧩 Folder Breakdown

- **Controllers/** → Handles request logic and interacts with Models.
- **Models/** → Defines the schema or data layer (if using database integration).
- **Routes/** → Express routers to organize different endpoints.
- **Views/** → EJS templates for rendering dynamic pages.
- **Middlewares/** → Session, authentication, and file upload logic.

---

## 📷 Screenshots

### 🎯 Landing Page

![App Preview](./1.png)

## 🧭 Future Enhancements

- Integrate MongoDB for persistent job and user data.
- Add admin dashboard for recruiters.
- Implement email notifications for job status.
- Add search and filter functionality for job listings.

---

## 👨‍💻 Author

**Kanishka Singh**
💌 [LinkedIn](https://www.linkedin.com/in/kanishka-singh-14291157/) | 🧑‍💻 [GitHub](https://github.com/kanishk-469)

---

## 🌟 Acknowledgments

Special thanks to:

- The Node.js & Express.js community.
- Fellow developers contributing to open-source tools like Multer, EJS, and dotenv.

---

🖤 _“Empowering Job Seekers, One Portal at a Time.”_
