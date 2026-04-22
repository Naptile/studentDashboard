# 🎓 Student Management API

A simple and scalable RESTful API built with Node.js, Express, and MongoDB for managing student records.

---

## 🚀 Features

* ✅ Create new student records
* 📄 Retrieve all students or a single student
* ✏️ Update student information
* ❌ Delete student records
* 🗄️ MongoDB integration using Mongoose
* 🔗 RESTful API structure

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **ODM:** Mongoose

---

## 📁 Project Structure

```
student-management-api/
│
├── models/        # Mongoose schemas
├── routes/        # API routes
├── controllers/   # Business logic
├── config/        # Database connection
├── server.js      # Entry point
└── package.json
```

---

## ⚙️ Installation

### 1. Clone the repository

```
git clone https://github.com/naptile/student-management-api.git
cd student-management-api
```

---

### 2. Install dependencies

```
npm install
```

---

### 3. Setup environment variables

Create a `.env` file in the root directory:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

### 4. Run the server

```
npm start
```

Or for development:

```
npm run dev
```

---

## 🌐 API Endpoints

### 📌 Base URL

```
http://localhost:5000/api/students
```

---

### 🔹 Get all students

```
GET /api/students
```

---

### 🔹 Get a single student

```
GET /api/students/:id
```

---

### 🔹 Create a new student

```
POST /api/students
```

**Body:**

```
{
  "name": "John Doe",
  "age": 20,
  "email": "john@gmail.com"
}
```

---

### 🔹 Update a student

```
PUT /api/students/:id
```

---

### 🔹 Delete a student

```
DELETE /api/students/:id
```

---

## 🧪 Testing the API

You can use:

* Postman
* Thunder Client (VS Code extension)
* cURL

---

## 🚀 Deployment

You can deploy this API using platforms like:

* Render
* Railway
* Heroku

---


## 👨‍💻 Author

**Naptile Peter**

* GitHub: https://github.com/naptile

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
