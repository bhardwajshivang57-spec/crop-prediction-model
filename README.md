# 🌾 Crop Prediction Model

A modern **frontend-based Crop Prediction Model** designed to assist farmers
in selecting the most suitable crop based on soil nutrients and weather conditions.

This project is developed as an **academic group project**, with major focus on
frontend design, usability, and system architecture.

---

## 👤 Developer Information

- **Name:** Shivang Bhardwaj  
- **Email:** bhardwajshivang57@gmail.com  
- **GitHub:** https://github.com/bhardwajshivang57-spec  

> Note:  
> This project was primarily designed and implemented by **Shivang Bhardwaj** as part
> of a group academic project.

---

## 📌 Project Overview

Crop selection is a critical factor in agricultural productivity.
Traditional farming methods often depend on experience, which may lead to poor
crop yield due to changing climate conditions.

The **Crop Prediction Model** provides a user-friendly interface where users can
input soil nutrients and weather parameters to get a crop recommendation.

⚠️ This repository currently contains the **frontend implementation only**.
The machine learning prediction logic can be integrated via a backend API
in future enhancements.

---

## ✨ Key Features

- Clean and modern user interface
- Responsive design (desktop & mobile friendly)
- Crop prediction input form (UI-based)
- Informative pages: Home, About, Predict, Contact
- Reusable React components (Navbar, Footer)
- Academic project ready structure

---

## 🧑‍💻 Technology Stack

- **React.js** – Frontend framework
- **Vite** – Development and build tool
- **Tailwind CSS** – Styling
- **JavaScript (ES6+)**
- **Git & GitHub** – Version control

---

## 📄 Pages & Functionality

- **Home Page**  
  Overview of the project, features, and call-to-action

- **Predict Page**  
  Allows users to enter soil and weather parameters and view prediction results (UI-level)

- **About Page**  
  Detailed explanation of the project, problem statement, solution, workflow, and technologies

- **Contact Page**  
  Displays group member details and contact information

---

## 🔁 System Workflow (Conceptual)

1. User enters soil nutrients (N, P, K)
2. User provides weather data (temperature, humidity, rainfall)
3. Frontend validates input data
4. (Future Scope) Data is sent to a backend ML model
5. Predicted crop is returned and displayed

---

## 🚀 Getting Started (Local Setup)

Follow the steps below to run the project locally:

```bash
# Clone the repository
git clone https://github.com/bhardwajshivang57-spec/crop-prediction-model.git

# Navigate to project directory
cd crop-prediction-model

# Install dependencies
npm install

# Start development server
npm run dev
