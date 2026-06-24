# Interactive Task Manager

## Project Description

Interactive Task Manager is a web application built using HTML, CSS, and JavaScript. It helps users manage daily tasks efficiently. Users can add, edit, delete, search, filter, and mark tasks as completed. All tasks are stored in localStorage, so data remains available even after refreshing the browser.

---

## Features

- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed/incomplete
- Search tasks
- Filter tasks (All, Active, Completed)
- Task statistics (Total, Active, Completed)
- Priority levels (High, Medium, Low)
- Due date support
- Dark Mode / Light Mode
- Data persistence using localStorage

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Local Storage API

---

## Project Structure

```text
week2-task-manager/
│── index.html
│
├── css/
│   ├── style.css
│   └── theme.css
│
├── js/
│   ├── app.js
│   ├── storage.js
│   ├── ui.js
│   └── utils.js
│
├── screenshots/
│
├── README.md
└── .gitignore
```

---

## How to Run the Project

1. Download or clone the repository.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser.
4. Start adding and managing tasks.

---

## Usage

1. Enter a task in the input field.
2. Select a priority level.
3. Choose a due date.
4. Click **Add Task**.
5. Use **Edit** to modify tasks.
6. Use **Delete** to remove tasks.
7. Use filters to view All, Active, or Completed tasks.
8. Use the search box to find tasks quickly.
9. Toggle Dark Mode using the Dark Mode button.

---

## Technical Details

### Data Structure

Each task is stored as an object:

```javascript
{
  id: Date.now(),
  text: "Learn JavaScript",
  completed: false,
  priority: "High",
  dueDate: "2026-06-24"
}
```

### Storage

Tasks are saved in browser localStorage:

```javascript
localStorage.setItem("tasks", JSON.stringify(tasks));
```

---

## Testing

### Test Case 1

Input:
Add a new task

Expected Result:
Task should be added to the list

### Test Case 2

Input:
Click Complete checkbox

Expected Result:
Task should be marked completed

### Test Case 3

Input:
Delete task

Expected Result:
Task should be removed

### Test Case 4

Input:
Search task name

Expected Result:
Matching tasks should be displayed

---

## Screenshots

Project screenshots are available in the `screenshots` folder.

---

## Future Improvements

- Drag and Drop task reordering
- Task categories
- Notifications and reminders
- Backup and Restore functionality

---

## Author

Sohil Khan

Week 2 JavaScript Fundamentals Project