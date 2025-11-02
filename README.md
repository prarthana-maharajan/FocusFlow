# 🎯 FocusFlow - Smart Todo Management App# FocusFlow - Todo Application



A full-stack MERN todo management application with **Eisenhower Matrix** prioritization, featuring a modern glassmorphism UI, smooth animations, and an intelligent task organization system.A full-stack todo application built with React, Node.js, Express, and MongoDB. FocusFlow helps you stay organized and productive with an intuitive interface for managing your tasks.



![MERN Stack](https://img.shields.io/badge/MERN-Stack-green) ![License](https://img.shields.io/badge/license-MIT-blue) ![Status](https://img.shields.io/badge/status-active-success)## Features



## ✨ Features- ✅ **Create** new todo items with title, description, and priority

- 📋 **Read** and display all todos with active/completed sections

### 🎨 Modern UI/UX- ✏️ **Update** existing todos or mark them as completed

- **Glassmorphism Design** - Beautiful backdrop blur effects throughout- 🗑️ **Delete** todos you no longer need

- **Dark/Light Theme** - Fully functional theme switcher with localStorage persistence- 🎨 Clean and user-friendly interface

- **Smooth Animations** - Powered by Framer Motion for delightful interactions- 📊 Statistics dashboard showing total, active, and completed tasks

- **Responsive Design** - Mobile-first approach, works on all devices- 🎯 Priority levels (Low, Medium, High)

- **Interactive Onboarding** - 6-step guided tour for new users- ⏰ Timestamp tracking for when todos were created



### 📋 Dual View System## Tech Stack

- **Dashboard (List View)** - Traditional todo list with inline editing and stats

- **Eisenhower Matrix View** - 4-quadrant prioritization system### Backend

  - 🔴 **Do First** - Urgent & Important- Node.js

  - 🔵 **Schedule** - Not Urgent but Important  - Express.js

  - 🟡 **Delegate** - Urgent but Not Important- MongoDB with Mongoose

  - ⚫ **Eliminate** - Neither Urgent nor Important- CORS

- dotenv

### ⚡ Smart Features

- **Auto-Categorization** - Tasks automatically sorted by urgency and importance### Frontend

- **Priority Levels** - High, Medium, Low with color-coded badges- React 18

- **Due Date Tracking** - Set deadlines and see urgency indicators- Axios for API calls

- **Progress Visualization** - Real-time stats and animated progress bars- CSS3 for styling

- **Inline Editing** - Quick updates without opening modals

- **Floating Action Buttons** - Quick add from any view## Project Structure



### 🔐 Authentication```

- JWT-based secure authenticationFocusFlow/

- Auto-verification (prototype mode)├── Backend/

- Protected routes│   ├── config/

- Session persistence│   │   └── database.js          # MongoDB connection

- Password encryption (bcryptjs, 10 salt rounds)│   ├── controllers/

│   │   └── todoController.js    # CRUD operations logic

## 🛠️ Tech Stack│   ├── models/

│   │   └── Todo.js              # Todo schema

### Frontend│   ├── routes/

- React 18│   │   └── todoRoutes.js        # API routes

- Vite 7.1.12│   ├── .env                     # Environment variables

- TailwindCSS 3.4.1│   ├── .gitignore

- Framer Motion│   ├── package.json

- React Router DOM│   └── server.js                # Express server setup

- Axios│

- Lucide React└── Frontend/

    ├── public/

### Backend    │   └── index.html

- Node.js    ├── src/

- Express.js    │   ├── components/

- MongoDB    │   │   ├── TodoForm.js      # Form for adding/editing todos

- Mongoose    │   │   ├── TodoForm.css

- JWT    │   │   ├── TodoItem.js      # Individual todo item

- bcryptjs    │   │   ├── TodoItem.css

- CORS    │   │   ├── TodoList.js      # List of todos

- Nodemon    │   │   └── TodoList.css

    │   ├── services/

## 🚀 Getting Started    │   │   └── todoService.js   # API calls

    │   ├── App.js               # Main application

### Prerequisites    │   ├── App.css

- Node.js (v14+)    │   ├── index.js

- MongoDB (local or Atlas)    │   └── index.css

- npm/yarn    ├── .gitignore

    └── package.json

### Installation```



1. **Clone the repository**## Prerequisites

```bash

git clone https://github.com/yourusername/focusflow.gitBefore running this application, make sure you have the following installed:

cd focusflow

```- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)

- **MongoDB** - Choose one option:

2. **Backend Setup**  - Local MongoDB - [Download](https://www.mongodb.com/try/download/community)

```bash  - MongoDB Atlas (Cloud) - [Sign up](https://www.mongodb.com/cloud/atlas)

cd Backend- **npm** (comes with Node.js)

npm install

```## Installation & Setup



Create `.env` file:### 1. Clone or Navigate to the Project

```env

PORT=5000```bash

MONGODB_URI=mongodb://localhost:27017/todo-appcd C:\prart\FocusFlow

JWT_SECRET=your_secret_key_here```

JWT_EXPIRE=30d

```### 2. Backend Setup



3. **Frontend Setup**#### Install Dependencies

```bash```bash

cd Frontendcd Backend

npm installnpm install

``````



4. **Start MongoDB**#### Configure Environment Variables

```bash

mongodThe `.env` file is already created. If you're using **local MongoDB**, the default settings should work:

```

```env

### Running the AppPORT=5000

MONGODB_URI=mongodb://localhost:27017/focusflow

Terminal 1 - Backend:```

```bash

cd BackendIf you're using **MongoDB Atlas**, update the `MONGODB_URI` in `.env`:

npm run dev

``````env

MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/focusflow?retryWrites=true&w=majority

Terminal 2 - Frontend:```

```bash

cd Frontend#### Start MongoDB (if using local installation)

npm run dev

```**Windows:**

```bash

- Frontend: `http://localhost:5173`# MongoDB should start automatically as a service

- Backend: `http://localhost:5000`# Or manually start it:

mongod

## 📁 Project Structure```



```**Mac/Linux:**

FocusFlow/```bash

├── Backend/sudo systemctl start mongod

│   ├── config/# or

│   │   └── database.jsbrew services start mongodb-community

│   ├── controllers/```

│   │   ├── authController.js

│   │   └── todoController.js#### Start the Backend Server

│   ├── models/```bash

│   │   ├── User.jsnpm start

│   │   └── Todo.js# For development with auto-restart:

│   ├── routes/npm run dev

│   │   ├── authRoutes.js```

│   │   └── todoRoutes.js

│   ├── package.jsonThe backend server will run on `http://localhost:5000`

│   └── server.js

│### 3. Frontend Setup

└── Frontend/

    ├── src/Open a new terminal and navigate to the Frontend directory:

    │   ├── components/

    │   │   ├── Navbar.jsx```bash

    │   │   ├── TodoForm.jsxcd C:\prart\FocusFlow\Frontend

    │   │   ├── TodoItem.jsx```

    │   │   ├── PrivateRoute.jsx

    │   │   ├── PublicRoute.jsx#### Install Dependencies

    │   │   └── AppGuide.jsx```bash

    │   ├── context/npm install

    │   │   ├── AuthContext.jsx```

    │   │   ├── TodoContext.jsx

    │   │   └── ThemeContext.jsx#### Start the Frontend Application

    │   ├── pages/```bash

    │   │   ├── Login.jsxnpm start

    │   │   ├── Register.jsx```

    │   │   ├── Dashboard.jsx

    │   │   └── PriorityMatrix.jsxThe application will open in your browser at `http://localhost:3000`

    │   ├── App.jsx

    │   └── main.jsx## API Endpoints

    └── package.json

```### Base URL: `http://localhost:5000/api/todos`



## 🎯 API Endpoints| Method | Endpoint | Description |

|--------|----------|-------------|

### Auth| GET | `/` | Get all todos |

```http| GET | `/:id` | Get a single todo |

POST   /api/auth/register      # Register user| POST | `/` | Create a new todo |

POST   /api/auth/login         # Login| PUT | `/:id` | Update a todo |

GET    /api/auth/me            # Get user| DELETE | `/:id` | Delete a todo |

PUT    /api/auth/lastpage      # Update last page| PATCH | `/:id/toggle` | Toggle todo completion status |

```

### Example API Requests

### Todos (Protected)

```http**Create a Todo:**

GET    /api/todos              # Get all todos```json

POST   /api/todos              # Create todoPOST /api/todos

PUT    /api/todos/:id          # Update todo{

DELETE /api/todos/:id          # Delete todo  "title": "Complete project documentation",

PATCH  /api/todos/:id/toggle   # Toggle completion  "description": "Write README and API docs",

```  "priority": "high"

}

## 🎨 Eisenhower Matrix Logic```



Tasks auto-categorize based on:**Update a Todo:**

```json

**Urgency** (Due Date):PUT /api/todos/:id

- Urgent: Due within 2 days{

- Not Urgent: Due later  "title": "Updated title",

  "completed": true

**Importance** (Priority):}

- Important: High/Medium priority```

- Not Important: Low priority

## Usage

## 🔒 Security

1. **Add a Todo**: Fill in the form at the top with a title, optional description, and priority level, then click "Add Todo"

- Password hashing (bcryptjs, 10 rounds)

- JWT authentication (30-day expiry)2. **View Todos**: Todos are organized into "Active Tasks" and "Completed" sections

- Protected API routes

- CORS configuration3. **Complete a Todo**: Click the checkbox next to a todo to mark it as complete/incomplete

- Token verification

4. **Edit a Todo**: Click the edit (✏️) button to modify a todo's details

## 🤝 Contributing

5. **Delete a Todo**: Click the delete (🗑️) button to remove a todo

1. Fork the project

2. Create feature branch (`git checkout -b feature/Feature`)6. **View Statistics**: Check the stats bar at the top to see your task counts

3. Commit changes (`git commit -m 'Add Feature'`)

4. Push (`git push origin feature/Feature`)## Troubleshooting

5. Open Pull Request

### Backend Issues

## 📝 License

**MongoDB Connection Error:**

MIT License - see LICENSE file- Make sure MongoDB is running

- Check your connection string in `.env`

## 👨‍💻 Author- For MongoDB Atlas, ensure your IP is whitelisted



**Your Name****Port Already in Use:**

- GitHub: [@yourusername](https://github.com/yourusername)- Change the PORT in `.env` to a different number

- LinkedIn: [yourprofile](https://linkedin.com/in/yourprofile)- Or kill the process using port 5000



## 🙏 Acknowledgments### Frontend Issues



- Eisenhower Matrix methodology**API Connection Error:**

- TailwindCSS- Ensure the backend server is running on port 5000

- Framer Motion- Check the API_URL in `src/services/todoService.js`

- Lucide React

- MongoDB**Dependencies Error:**

- Delete `node_modules` folder

---- Delete `package-lock.json`

- Run `npm install` again

⭐ **Star this repo if you find it helpful!**

## Future Enhancements

Made with ❤️ and React

- User authentication and authorization
- Due dates and reminders
- Categories/tags for todos
- Search and filter functionality
- Dark mode
- Mobile responsive improvements
- Drag-and-drop reordering

## License

This project is open source and available under the MIT License.

## Author

Created as a learning project to understand full-stack CRUD operations.

---

**Happy Organizing! 🎯**
