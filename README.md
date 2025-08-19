<div align="center">
  <img alt="House Plant Identifier Application Screenshot" src="./screenshot/house plant identifier full stack computer vision app.png" />
</div>

# 🌿 House Plant Species Identifier (Frontend)

This repository contains the **React frontend** for the House Plant Species Identifier, a full-stack, decoupled machine learning application. This user interface was initially bootstrapped using Google AI Studio and then customized to connect to a dedicated backend API.

The application provides a clean, responsive, and interactive UI for users to upload an image of a house plant and receive an instant classification from the AI model.

---

### 🔗 Project Links

This project is part of a larger full-stack system. Here are all the relevant links:

| Link                                   | URL                                                                                                         |
| :------------------------------------- | :---------------------------------------------------------------------------------------------------------- |
| 🚀 **Live Demo**                       | **[house-plant-frontend.vercel.app](https://house-plant-frontend-3vsr32tzq-md-ehsanul-haque-kanans-projects.vercel.app/)** |
| 🎨 **Frontend Repository (This Repo)**     | [github.com/MdEhsanulHaqueKanan/house-plant-frontend](https://github.com/MdEhsanulHaqueKanan/house-plant-frontend) |
| ⚙️ **Backend API Repository (Flask)** | [github.com/MdEhsanulHaqueKanan/house-plant-api](https://github.com/MdEhsanulHaqueKanan/house-plant-api)       |
| 📦 **Original Monolithic Project**     | [github.com/MdEhsanulHaqueKanan/house-plant-species-identifier-machine-learning-flask-app](https://github.com/MdEhsanulHaqueKanan/house-plant-species-identifier-machine-learning-flask-app) |


### ✨ Features

*   **Modern UI:** Built with React, TypeScript, and Vite for a fast and smooth user experience.
*   **Responsive Design:** A clean, mobile-first interface styled with Tailwind CSS.
*   **Interactive Uploader:** Supports drag-and-drop and file selection for image uploads.
*   **Real-time Feedback:** Displays loading states during API calls and presents prediction results with animated confidence bars.
*   **Decoupled Architecture:** Communicates with a remote Python/Flask backend hosted on Hugging Face Spaces.

### 💻 Local Setup

**Prerequisites:** [Node.js](https://nodejs.org/) (v18 or higher recommended)

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/MdEhsanulHaqueKanan/house-plant-frontend.git
    cd house-plant-frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
The application will be available at `http://localhost:5173`.

**Note:** This frontend is configured to connect to the live API deployed on Hugging Face. The backend does not need to be run locally for this frontend to work.

---