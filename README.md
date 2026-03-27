# 🚀 MERN Stack Application

This is a full-stack **MERN (MongoDB, Express, React, Node.js)**
application with a separate client and server setup.

------------------------------------------------------------------------

## 📁 Project Structure

root/ │ ├── Client/ \# React frontend └── Server/ \# Node.js backend

------------------------------------------------------------------------

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

``` bash
git clone <your-repo-url>
cd <your-project-folder>
```

------------------------------------------------------------------------

## 💻 Client Setup (Frontend)

``` bash
cd Client
npm install
npm run dev
```

### 🔐 Environment Variables (Client)

Create a `.env` file inside the **Client** folder and add:

VITE_BACKEND_URL=your_backend_url

Example: VITE_BACKEND_URL=http://localhost:5000

------------------------------------------------------------------------

## 🖥️ Server Setup (Backend)

``` bash
cd Server
npm install
nodemon src/app.js
```

> Make sure nodemon is installed globally:

``` bash
npm install -g nodemon
```

------------------------------------------------------------------------

### 🔐 Environment Variables (Server)

Create a `.env` file inside the **Server** folder and add:

DOMAIN=your_domain\
SECRET_KEY=your_secret_key\
DATABASE_LINK=your_mongodb_connection_string

Example: DOMAIN=http://localhost:5000\
SECRET_KEY=mysecret123\
DATABASE_LINK=mongodb+srv://username:password@cluster.mongodb.net/dbname

------------------------------------------------------------------------

## 🔄 How It Works

-   The client (React) communicates with the backend using
    VITE_BACKEND_URL\
-   The server (Node.js + Express) handles API requests and connects to
    MongoDB

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   Frontend: React, Vite\
-   Backend: Node.js, Express\
-   Database: MongoDB\
-   Tools: Nodemon, Environment Variables

------------------------------------------------------------------------

## 🚀 Features

-   Full-stack MERN architecture\
-   API integration\
-   Environment-based configuration\
-   Fast development

------------------------------------------------------------------------

## ⚠️ Notes

-   Do not commit `.env` files\
-   Use MongoDB Atlas or local MongoDB

------------------------------------------------------------------------

## 👨‍💻 Author

Sahil Kumbharkar
