# 📝 React To-Do List App

A simple and interactive **To-Do List Application** built using **React.js** and **JSON Server**.  
This app allows users to **add, edit, delete, and mark tasks as complete**, with persistent local data storage through a fake REST API.

---

## 🚀 Features

-  Add new tasks  
-  Edit existing tasks inline  
-  Mark tasks as completed  
-  Delete tasks  
-  Persistent data storage with JSON Server  
-  Auto UI updates using React Hooks (`useState`, `useEffect`)

---

##  Tech Stack

| Category | Technology |
|-----------|-------------|
| **Frontend** | React.js |
| **Backend (API)** | JSON Server |
| **Styling** | CSS |
| **Package Manager** | npm |

---

## ⚙️ Installation & Setup

Follow these steps to set up and run the project locally 👇  

### 1️. Clone the repository
```bash
git clone https://github.com/yashchorage-dev/react-todo-app.git
cd react-todo-app

2️. Install dependencies

Install all the required npm packages for React:

npm install
3️. Install JSON Server

If you don’t have json-server installed globally:

npm install -g json-server
Or
install it locally as a dev dependency:

npm install json-server --save-dev

4️. Start the JSON Server

Start the fake REST API using your local db.json file:

npx json-server --watch db.json --port 5000


✅ You’ll see:

Resources
http://localhost:5000/tasks

Visit http://localhost:5000/tasks
 to view your data.

5️. Start the React app

Open another terminal window and run:

npm start


Your app will now be live at 👉 http://localhost:3000
