# Simple To-Do App

This is a small To-Do application.  
It has two parts:
- A **frontend** made with React
- A **backend** made with Node.js, Express, and SQLite

The app lets you:
- Add a task
- Mark a task as completed
- Delete a task
- Save tasks in a database so they do not disappear

---

## How to Run the Project

### 1. Start the Backend
1. Open a terminal
2. Go to the backend folder:
   cd backend
3. Install packages:
   npm install
4. Start the server:
   node server.js

The backend runs on:
http://localhost:5000

---

### 2. Start the Frontend
1. Open another terminal
2. Go to the frontend folder:
   cd frontend
3. Install packages:
   npm install
4. Start React:
   npm start

The frontend will open in your browser on:
http://localhost:3000  
(or another port if 3000 is busy)

---

## API Endpoints (Backend)

### GET /api/todos
Gets all tasks.

### POST /api/todos
Adds a new task.  

### PUT /api/todos/:id
Updates a task’s completed status.

### DELETE /api/todos/:id
Deletes a task.

---

## Project Structure

TO_DO_APP/
- backend/
- frontend/
- README.md

---

## What the App Can Do
- Shows a list of tasks
- Lets you add new tasks
- Lets you delete tasks
- Lets you mark tasks as done
- Saves everything in a SQLite database

## How to Mark the Task as Competed
To mark a task as completed, simply click on the task text.  
The task will show a strike through to indicate that it is completed.  
Click it again if you want to undo the completed state.

---

## Notes
Make sure the backend is running before you open the frontend.  
The app will not work if the backend is off.
