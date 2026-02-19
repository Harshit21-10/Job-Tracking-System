# 📊 Job Tracking System

A full-stack web application designed to help job seekers efficiently manage and monitor their job applications throughout the hiring process. The system provides a centralized platform to track applications, update statuses, organize job details, and improve overall job search productivity.

---

## 📌 Overview

The **Job Tracking System** is a productivity-focused application that allows users to keep track of all job applications in one place. Instead of managing applications through spreadsheets or scattered notes, users can maintain a structured workflow that reflects the real hiring lifecycle.

The application emphasizes clean UI design, efficient data management, and a smooth user experience, making it easier to monitor progress and stay organized during a job search.

---

## 🚀 Key Features

### 🧾 Job Application Management

* Add new job applications with company and role details
* Store application links, notes, and important information
* Edit or delete existing entries

### 🔄 Application Status Tracking

Track job progress through customizable stages such as:

* Applied
* Shortlisted
* Interview Scheduled
* Offer Received
* Rejected

### 📋 Tabular Dashboard View

* Clean table-based layout for quick visibility
* Easy status updates
* Organized application history

### 🔎 Search & Filtering

* Search jobs by company or role
* Filter applications based on status
* Quickly locate specific applications

### 🎨 Modern User Interface

* Responsive React-based UI
* Smooth animations
* User-friendly workflow design

---

## 🏗️ Tech Stack

### Backend

* **Java**
* **Spring Boot**
* **Spring Data JPA**
* **RESTful APIs**
* **JWT Authentication**

### Frontend

* **ReactJS**
* Modern component-based architecture
* CSS-based styling
* Interactive UI elements

### Database

* **MySQL**
* Relational schema for structured job tracking

---

## 🧩 System Architecture

```
React Frontend
        │
        ▼
Spring Boot Backend (REST APIs)
        │
        ▼
MySQL Database
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/job-tracking-system.git
cd job-tracking-system
```

---

### 2️⃣ Database Setup (MySQL)

Create a database:

```sql
CREATE DATABASE job_tracker_db;
```

Update backend configuration in `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/job_tracker_db
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

### 3️⃣ Run Backend

```bash
./mvnw spring-boot:run
```

Backend runs at:

```
http://localhost:8080
```

---

### 4️⃣ Run Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

## 📂 Project Structure

```
backend/
 ├── controller/
 ├── service/
 ├── repository/
 ├── entity/
 ├── config/
 └── security/

frontend/
 ├── components/
 ├── pages/
 ├── services/
 └── styles/
```

---

## 🔐 Authentication

* JWT-based authentication system
* Secure API endpoints
* Session-independent login handling

---

## ✅ Future Enhancements

* Email reminders for application follow-ups
* Interview scheduling calendar
* Analytics dashboard (applications vs success rate)
* Resume attachment support
* Cloud deployment (AWS/GCP)

---

## 🎯 Learning Outcomes

This project demonstrates:

* Full-stack application development
* REST API design using Spring Boot
* Secure authentication using JWT
* Database modeling with MySQL
* Modern React frontend architecture
* Real-world CRUD workflow implementation

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Submit a Pull Request

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Built as a full-stack project to simplify and organize the job application tracking process for job seekers.

---

⭐ If you find this project helpful, consider giving it a star!
