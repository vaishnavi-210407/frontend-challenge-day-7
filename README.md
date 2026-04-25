🚀 Day 7 / 21 — To-Do App (Advanced)
📌 Project Name

To-Do App (Advanced)

🎯 Goal

Enhance the basic To-Do app by adding advanced features like edit, mark complete, and persistent storage using localStorage.

🧩 Features
➕ Add tasks
❌ Delete tasks
✅ Mark tasks as completed
✏️ Edit tasks
💾 Save tasks in localStorage
🔄 Load saved tasks on page reload
🔄 Step-by-Step Flow
User enters a task and clicks “Add”
Task is stored in an array
Task list is rendered dynamically
User can mark a task as complete
User can edit task text
User can delete tasks
All changes are saved in localStorage
On reload → tasks are loaded from storage
🖥 UI Plan
Input field
Add button
Task list container
Checkbox for completion
Edit button
Delete button
⚙️ Logic Plan
Store tasks as objects → { text, completed }
Use event listeners for add/edit/delete
Update UI after every action
Sync data with localStorage using JSON.stringify()
Load tasks using JSON.parse() on page load
🚧 Edge Cases
Empty input
Editing to empty value
Duplicate tasks
localStorage cleared or unavailable
Rapid actions (edit/delete spam)
🛠 Tech Stack
HTML5
CSS3
JavaScript (Vanilla JS)
📂 Project Structure
todo-app-advanced/
│
├── index.html
├── style.css
└── script.js
💡 Key Learning
Working with objects & arrays
localStorage (data persistence)
CRUD operations (Create, Read, Update, Delete)
Managing complex UI states
✨ Future Improvements
Add filters (All / Completed / Pending)
Drag & drop tasks
Add due dates & reminders
Backend integration
🙌 Author

Vaishnavi Chaudhari
