# React Task Manager Application

## Project Overview
This project is a Task Manager Application developed using React.js. The application allows users to manage daily tasks by adding, editing, deleting, completing, and filtering tasks. The project was created to understand the fundamentals of React such as components, hooks, state management, props, event handling, and Local Storage. The UI was styled using CSS and simple animations were added using CSS transitions and keyframes for better user experience.

---

## Features
- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Filter tasks based on status
- Sort tasks alphabetically
- Local Storage support for data persistence
- Responsive and clean user interface
- Reusable React components

---

## Technologies Used
- React.js
- JavaScript (ES6)
- HTML5
- CSS3

---

## React Concepts Implemented
- Functional Components
- JSX Syntax
- Props
- State Management
- useState Hook
- useEffect Hook
- Event Handling
- Component-Based Architecture
- Local Storage Integration

---

## Project Structure

```text
react-task-manager/
│
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── TaskInput.js
│   │   ├── TaskList.js
│   │   └── TaskItem.js
│   │
│   ├── App.js
│   ├── App.css
│   └── index.js
│
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

---

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/abi178/react-task-manager.git
```

### Step 2: Navigate to the Project Folder

```bash
cd react-task-manager
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Run the Application

```bash
npm start
```

The application will run at:

```text
http://localhost:3000
```

---

## Application Workflow

### Adding Tasks
Users can type a task in the input field and add it to the task list.

### Editing Tasks
Existing tasks can be modified using the edit option.

### Deleting Tasks
Tasks can be removed permanently from the list.

### Completing Tasks
Users can mark tasks as completed using the checkbox option.

### Filtering Tasks
Tasks can be filtered as:
- All Tasks
- Completed Tasks
- Pending Tasks

### Sorting Tasks
Tasks are automatically sorted alphabetically for better organization.

### Local Storage
The application uses Local Storage to save task data so that tasks remain available even after refreshing the page.

---

## CRUD Operations Implemented

| Operation | Description |
|---|---|
| Create | Add new tasks |
| Read | Display tasks |
| Update | Edit and complete tasks |
| Delete | Remove tasks |

---

## Reusable Components

### TaskInput Component
Handles task input and adding new tasks.

### TaskList Component
Displays all tasks in the application.

### TaskItem Component
Handles editing, deleting, and completing individual tasks.

---

## Challenges Faced
During development, there were issues related to Local Storage persistence and React state updates. These were solved using the useEffect hook and by properly initializing state from Local Storage.

---

## Learning Outcomes
This project helped with understanding,
- How React applications are structured
- How reusable components are created
- How state and props work in React
- How to use React hooks effectively
- How Local Storage works in React applications
- How CRUD operations are implemented in frontend development

---

## Live Demo

https://react-task-manager-2r2fizhya-abhirami-react.vercel.app

---

## Deployment

The project was deployed using Vercel.

---

## Conclusion
This project helped in understanding the basics of React.js and component-based frontend development. It also provided practical experience with hooks, state management, reusable components, and Local Storage persistence.
