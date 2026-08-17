# React Notes App

A lightweight, modern note-taking application built with **React** and **Vite**. The application allows users to create, edit, select, and manage notes with real-time text synchronization.

> **Status:** In Active Development (WIP)

---

## Features

* **Dynamic Note Creation:** Instantly create new notes with unique IDs using `crypto.randomUUID()`.
* **Real-time Synchronization:** Notes automatically update in the sidebar list as you type inside the editor.
* **Note Selection:** Switch between notes from the sidebar.
* **Modern Dark UI:** Responsive two-column layout with styled control buttons and text truncation.

---

## Roadmap / Planned Features

* Note Creation & Editing
* Real-time Sidebar Sync
* Delete Note Functionality *(In Progress)*
* Search Notes Filter *(In Progress)*
* LocalStorage Data Persistence

---

## Tech Stack

* **Frontend Framework:** React

  * Hooks: `useState`, `useMemo`
* **Build Tool:** Vite
* **Styling:** CSS3 (Flexbox, Dark Theme)

---

## Project Structure


notepad-project/
├── public/
├── src/
│   ├── assets/
│   │   ├── create.svg
│   │   ├── remove.svg
│   │   └── search.svg
│   ├── components/
│   │   ├── NotesList.jsx
│   │   ├── Page.jsx
│   │   └── SideBar.jsx
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js


---

## Getting Started

### Prerequisites

Ensure you have **Node.js v16 or higher** installed on your system.

### Installation

#### 1. Clone the repository


git clone https://github.com/Shyam091/notepad-project.git


#### 2. Navigate into the project directory


cd notepad-project


#### 3. Install dependencies


npm install


#### 4. Start the development server


npm run dev


#### 5. Open the application

Open the URL shown in your terminal. By default, Vite usually runs the application at:


http://localhost:5173


---

## License

This project is open-source and available under the **MIT License**.

---

## Git Commands to Push Your Project

If you are pushing this project to GitHub for the first time:

### 1. Initialize Git


git init


### 2. Stage all files


git add .


### 3. Create the initial commit


git commit -m "feat: initial commit with note creation, editing, and layout"


### 4. Connect your GitHub repository


git branch -M main
git remote add origin https://github.com/Shyam091/notepad-project.git


### 5. Push your project


git push -u origin main


---

## Author

**Shyam091**

GitHub: https://github.com/Shyam091
