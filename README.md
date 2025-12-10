# React Notes App

A simple React Notes application with full CRUD support and persistent storage using localStorage.  
The project follows clean component separation and controlled state management.

---

[Visit Live Site](https://notes-app-ten-mocha.vercel.app/)

## Features

- Create notes  
- View saved notes  
- Edit existing notes  
- Delete notes  
- Data persists after page refresh  
- Clean and reusable component structure  
- Styled with plain CSS  

---

## Project Structure

```

src/
│── App.jsx
│── NotesPage.jsx
│── NoteForm.jsx
│── NoteItem.jsx
│── index.css

````

---

## Component Responsibilities

### App.jsx
Entry point of the application.  
Loads global styles and renders the main page.

### NotesPage.jsx
Handles:
- Notes state
- CRUD logic
- localStorage persistence
- Editing control

This file contains all business logic.

### NoteForm.jsx
Handles:
- User input
- Submit and reset actions
- Edit mode handling

Receives logic through props only.

### NoteItem.jsx
Handles:
- Displaying a single note
- Edit and delete actions

No state or logic inside.

---

## Data Persistence

Notes are stored in the browser using localStorage.

- On page load, saved notes load automatically
- On every change, notes save automatically
- Refreshing the page does not clear data

---

## Technologies Used

- React
- JavaScript
- CSS

---

## How to Run the Project

1. Create a React project
   ```bash
   npm create vite@latest notes-app
   cd notes-app
   npm install
   npm run dev
````

2. Replace the `src` folder files with the provided code

3. Open the browser and start using the app

---

## Learning Outcomes

* CRUD operations in React
* State lifting and separation
* Controlled components
* localStorage usage
* Reusable components
* Clean project structure


```
