# Todo App Assignment
This Project is a single page React application designed to add, delete, filter and edit the todo tasks.

## Features Overview
- Enhanced Todo apps with filters and persistence
- Form handling with validation and passowrd toggle
- Dynamic multi-input progerss bar
- Persistent countdown timer with pause/resume
- Live search with real time highlighting
- LocalStorage persistence across refreshes

## Tech Stack
- **React**
- **Vite**
- **Tailwind CSS**

## Prerequesites
  Make sure you ahve following installed:
   - **Node.js** v18.x or higher
   - **npm** or **yarn**
     
  check versions:
    ```bash
    node -v
    npm -v

## Project Setup

  ### Install Dependencies
    npm install
  
  ### Start Development Server
    npm run dev

## Tasks Explanation

  ### Enhanced Todo App
  - Add, complete and filter tasks
  - Task properties: id, text, completed, priority
  - Filters: **All**, **Active**, **Completed**
  - Persistent storage using useEffect+LocalStorage
  
  ### Form Handling and Validation
  - Controlled form inputs
  - Inline validation with error messages
  - Email validation using Regex
  - Password visibility tool
  
  ### Dynamic Multi-Input Progress Bar
  - Multi Inputs controlling individual progress bars
  - Main progress bar calculated from sub-inputs
  - Dynamic color changes based on value
  
  ### Advance Countdown Timer
  - Start, pause, resume and reset functionality
  - Millisecond precision using setInterval
  - Timer state persisted LocalStorage
  
  ### LIve Search with Highlighting
  - Real-time search filtering
  - Case-insensitive matching
  - Highlight matched text in results
  - Display total reset count

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
