# Text-to-Image-Generator

A web-based application that generates images from text prompts using a frontend interface and a backend inference service.

This project is structured with a separate **client** and **server**, making it easy to understand, extend, and deploy.

---

## 🧠 Overview

Text-to-Image-Generator allows users to enter a natural language prompt and receive an AI-generated image that visually represents the description.

The project demonstrates the basic architecture of a text-to-image system, combining:
- a frontend UI for user interaction
- a backend service that handles image generation logic

---

## 🚀 Features

- Generate images from text prompts
- Clean separation between frontend and backend
- Simple setup for local development
- Easy to extend with more advanced models or APIs

---

## 📁 Project Structure

    Text-to-Image-Generator/
        ├── client/          # Frontend application
        ├── server/          # Backend API and image generation logic
        ├── .gitignore
        ├── package.json     # Root project configuration
        └── README.md




---

## 🛠️ Tech Stack

- **Frontend:** JavaScript (framework inside `client/`)
- **Backend:** Node.js (inside `server/`)
- **Package Manager:** npm

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/Shiva-Manda/Text-to-Image-Generator.git
cd Text-to-Image-Generator
```


### 2. Install dependencies

  If client and server are separate:
  
  cd client
  npm install
  cd ../server
  npm install


### 3.Running the Project
  Start the backend server
  cd server
  npm start
  
  Start the frontend client
  cd client
  npm start
  
  
After both are running, open the browser at the URL shown in the terminal
(commonly http://localhost:3000).
