# Library Usage Map - Where Each Library is Used

## 📚 **Complete Library Usage Breakdown**

This document shows **exactly where** each library is used in your application.

---

## 🔧 **BACKEND LIBRARIES**

### **1. Express.js** - Web Framework

#### **Used in 6 files:**

**server/server.js** (Main server file)
```javascript
const express = require('express');
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/users', authRoutes);
app.use('/api/internships', internshipRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/contact', contactRoutes);

// Start server
app.listen(PORT);
```

**server/routes/authRoutes.js**
```javascript
const express = require('express');
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
```

**server/routes/internshipRoutes.js**
```javascript
const express = require('express');
const router = express.Router();

router.get('/', getInternships);
router.post('/', createInternship);
```

**server/routes/messageRoutes.js**
```javascript
const express = require('express');
const router = express.Router();

router.get('/', getMessages);
router.post('/', sendMessage);
router.put('/:id/read', markAsRead);
```

**server/routes/contactRoutes.js**
```javascript
const express = require('express');
const router = express.Router();

router.post('/', submitContact);
router.get('/', protect, getAllContacts);
```

**Purpose:** Create routes, handle HTTP requests, middleware

---

### **2. Mongoose** - MongoDB ODM

#### **Used in 9 files:**

**server/config/db.js** (Database connection)
```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
};
```

**server/models/User.js** (User schema)
```javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'organization'], default: 'student' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
```

**server/models/Internship.js** (Internship schema)
```javascript
const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: String,
    type: String,
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
```

**server/models/Application.js** (Application schema)
```javascript
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    internship: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship' },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, default: 'Pending' }
});
```

**server/models/Message.js** (Message schema)
```javascript
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    fromEmail: String,
    toEmail: String,
    subject: String,
    message: String,
    read: { type: Boolean, default: false }
}, { timestamps: true });
```

**server/models/Contact.js** (Contact schema)
```javascript
const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    subject: String,
    message: String
}, { timestamps: true });
```

**server/seed.js** (Database seeding)
```javascript
const mongoose = require('mongoose');
await mongoose.connect(process.env.MONGO_URI);
```

**server/clearData.js** (Clear database)
```javascript
const mongoose = require('mongoose');
await Internship.deleteMany({});
```

**Purpose:** Define schemas, interact with MongoDB, data validation

---

### **3. bcrypt** - Password Hashing

#### **Used in 2 files:**

**server/models/User.js** (Hash passwords)
```javascript
const bcrypt = require('bcrypt');

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Compare passwords
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};
```

**server/seed.js** (Hash seed data passwords)
```javascript
const bcrypt = require('bcrypt');

const hashedPassword = await bcrypt.hash('password123', 10);
```

**Purpose:** Secure password storage, password verification

---

### **4. jsonwebtoken (JWT)** - Authentication

#### **Used in 2 files:**

**server/controllers/authController.js** (Generate tokens)
```javascript
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// In registerUser and loginUser:
token: generateToken(user._id)
```

**server/middleware/authMiddleware.js** (Verify tokens)
```javascript
const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
};
```

**Purpose:** Create auth tokens, verify user identity

---

### **5. cors** - Cross-Origin Resource Sharing

#### **Used in 1 file:**

**server/server.js** (Enable CORS)
```javascript
const cors = require('cors');

app.use(cors());
```

**Purpose:** Allow frontend (port 3000) to call backend (port 5000)

---

### **6. dotenv** - Environment Variables

#### **Used in 1 file:**

**server/server.js** (Load .env file)
```javascript
const dotenv = require('dotenv');
dotenv.config();

// Now can access:
process.env.MONGO_URI
process.env.JWT_SECRET
process.env.PORT
```

**Purpose:** Load secrets from `.env` file

---

## ⚛️ **FRONTEND LIBRARIES**

### **1. React** - UI Library

#### **Used in ALL 20+ component files:**

**client/src/main.jsx** (App initialization)
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
```

**client/src/App.jsx** (Main app component)
```javascript
import React from 'react';

function App() {
    return <Routes>...</Routes>;
}
```

**client/src/pages/StudentLogin.jsx** (Example page)
```javascript
import React, { useState } from 'react';

const StudentLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    return <form>...</form>;
};
```

**All pages use React:**
- Home.jsx
- Login.jsx
- StudentLogin.jsx
- OrgLogin.jsx
- Register.jsx
- StudentDashboard.jsx
- OrgDashboard.jsx
- Browse.jsx
- ContactSupport.jsx
- About.jsx
- ForStudents.jsx
- ForOrganizations.jsx

**All components use React:**
- Navbar.jsx
- Footer.jsx
- MatrixBackground.jsx
- JobBuddy.jsx
- ContactUs.jsx
- ProtectedRoute.jsx
- AuthPromptModal.jsx
- AnimationExamples.jsx

**Purpose:** Build UI components, manage state, render pages

---

### **2. React Router DOM** - Navigation

#### **Used in 14 files:**

**client/src/main.jsx** (Router setup)
```javascript
import { BrowserRouter } from 'react-router-dom';

<BrowserRouter>
    <App />
</BrowserRouter>
```

**client/src/App.jsx** (Route definitions)
```javascript
import { Routes, Route } from 'react-router-dom';

<Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
</Routes>
```

**client/src/components/Navbar.jsx** (Navigation links)
```javascript
import { Link, useLocation, useNavigate } from 'react-router-dom';

<Link to="/">Home</Link>
<Link to="/about">About</Link>

const location = useLocation();
const navigate = useNavigate();
```

**client/src/components/Footer.jsx**
```javascript
import { Link } from 'react-router-dom';

<Link to="/contact-support">Contact</Link>
```

**client/src/pages/StudentLogin.jsx** (Programmatic navigation)
```javascript
import { useNavigate, useLocation } from 'react-router-dom';

const navigate = useNavigate();
navigate('/student-dashboard');
```

**client/src/pages/OrgLogin.jsx**
```javascript
import { Link, useNavigate, useLocation } from 'react-router-dom';
```

**client/src/pages/Register.jsx** (URL parameters)
```javascript
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

const [searchParams] = useSearchParams();
const role = searchParams.get('role');
```

**client/src/pages/StudentDashboard.jsx**
```javascript
import { useNavigate } from 'react-router-dom';

const handleLogout = () => {
    navigate('/login');
};
```

**client/src/components/ProtectedRoute.jsx** (Route protection)
```javascript
import { Navigate, Outlet, useLocation } from 'react-router-dom';

if (!userInfo) {
    return <Navigate to="/login" replace />;
}
return <Outlet />;
```

**Also used in:**
- Home.jsx
- Login.jsx
- ForStudents.jsx
- ForOrganizations.jsx
- AuthPromptModal.jsx

**Purpose:** Page navigation, URL routing, protected routes

---

### **3. Axios** - HTTP Client

#### **Used in 5 files:**

**client/src/pages/StudentLogin.jsx** (Login API call)
```javascript
import axios from 'axios';

const res = await axios.post('http://localhost:5000/api/users/login', formData);
localStorage.setItem('userInfo', JSON.stringify(res.data));
```

**client/src/pages/OrgLogin.jsx** (Organization login)
```javascript
import axios from 'axios';

const res = await axios.post('http://localhost:5000/api/users/login', formData);
```

**client/src/pages/Register.jsx** (Registration)
```javascript
import axios from 'axios';

const res = await axios.post('http://localhost:5000/api/users/register', {
    name, email, password, role
});
```

**client/src/pages/StudentDashboard.jsx** (Multiple API calls)
```javascript
import axios from 'axios';

// Fetch internships
const res = await axios.get('http://localhost:5000/api/internships');

// Update profile
await axios.put(`http://localhost:5000/api/users/profile/${userId}`, profile, {
    headers: { 'Authorization': `Bearer ${token}` }
});

// Submit application
await axios.post('http://localhost:5000/api/internships/apply', applicationData);
```

**client/src/components/ContactUs.jsx** (Contact form)
```javascript
import axios from 'axios';

const response = await axios.post('http://localhost:5000/api/contact', formData);
```

**Purpose:** Make API calls to backend, handle responses

---

### **4. Lucide React** - Icons

#### **Used in 10+ files:**

**client/src/pages/StudentLogin.jsx**
```javascript
import { GraduationCap, Eye, EyeOff } from 'lucide-react';

<GraduationCap className="h-8 w-8" />
<Eye className="h-5 w-5" />
```

**client/src/pages/OrgLogin.jsx**
```javascript
import { Building2, Eye, EyeOff } from 'lucide-react';

<Building2 className="h-8 w-8" />
```

**client/src/pages/StudentDashboard.jsx**
```javascript
import { 
    Briefcase, MapPin, Clock, DollarSign, 
    Search, Filter, Star, Send, Download,
    User, Mail, Phone, GraduationCap, Award
} from 'lucide-react';
```

**client/src/pages/OrgDashboard.jsx**
```javascript
import { 
    Briefcase, Users, Clock, CheckCircle,
    Plus, Edit2, Trash2, Mail, Building2
} from 'lucide-react';
```

**client/src/components/Navbar.jsx**
```javascript
import { Menu, X, LogOut } from 'lucide-react';
```

**client/src/components/JobBuddy.jsx**
```javascript
import { MessageCircle, X, Send } from 'lucide-react';
```

**Also used in:**
- Home.jsx
- Register.jsx
- ContactSupport.jsx
- Footer.jsx
- Browse.jsx

**Purpose:** Display icons throughout the UI

---

### **5. Framer Motion** - Animations

#### **Used in 3 files:**

**client/src/components/AnimationExamples.jsx** (Animation showcase)
```javascript
import { motion } from 'framer-motion';

<motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
>
    Content
</motion.div>
```

**client/src/pages/Home.jsx** (Page animations)
```javascript
import { motion } from 'framer-motion';

<motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
>
```

**client/src/components/JobBuddy.jsx** (Chatbot animations)
```javascript
import { motion, AnimatePresence } from 'framer-motion';

<AnimatePresence>
    {isOpen && (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
        >
            Chatbot content
        </motion.div>
    )}
</AnimatePresence>
```

**Purpose:** Smooth animations, transitions, micro-interactions

---

## 📊 **LIBRARY USAGE SUMMARY**

### **Backend Libraries (7):**

| Library | Files Using It | Primary Files |
|---------|----------------|---------------|
| **Express** | 6 files | server.js, all route files |
| **Mongoose** | 9 files | db.js, all model files, seed.js |
| **bcrypt** | 2 files | User.js, seed.js |
| **jsonwebtoken** | 2 files | authController.js, authMiddleware.js |
| **cors** | 1 file | server.js |
| **dotenv** | 1 file | server.js |
| **nodemon** | 0 files | Used via npm script only |

### **Frontend Libraries (6):**

| Library | Files Using It | Primary Files |
|---------|----------------|---------------|
| **React** | 20+ files | All pages & components |
| **React Router** | 14 files | main.jsx, App.jsx, all pages |
| **Axios** | 5 files | Login pages, Register, Dashboard, ContactUs |
| **Lucide React** | 10+ files | All pages with icons |
| **Framer Motion** | 3 files | AnimationExamples, Home, JobBuddy |
| **Tailwind CSS** | All files | Used via className (not imported) |

---

## 🗺️ **FILE-BY-FILE BREAKDOWN**

### **Backend Files:**

```
server/
├── server.js ─────────────── express, dotenv, cors, connectDB
├── config/
│   └── db.js ─────────────── mongoose
├── models/
│   ├── User.js ───────────── mongoose, bcrypt
│   ├── Internship.js ─────── mongoose
│   ├── Application.js ────── mongoose
│   ├── Message.js ────────── mongoose
│   └── Contact.js ────────── mongoose
├── controllers/
│   ├── authController.js ─── User model, jwt
│   ├── internshipController.js ─ Internship model
│   ├── messageController.js ── Message model
│   └── contactController.js ── Contact model
├── middleware/
│   └── authMiddleware.js ─── jwt, User model
├── routes/
│   ├── authRoutes.js ─────── express, authController
│   ├── internshipRoutes.js ─ express, internshipController
│   ├── messageRoutes.js ──── express, messageController
│   └── contactRoutes.js ──── express, contactController
└── seed.js ───────────────── mongoose, bcrypt, models
```

### **Frontend Files:**

```
client/src/
├── main.jsx ──────────────── React, ReactDOM, BrowserRouter
├── App.jsx ───────────────── React, Routes, Route
├── pages/
│   ├── Home.jsx ──────────── React, Link, motion, icons
│   ├── Login.jsx ─────────── React, Link, icons
│   ├── StudentLogin.jsx ──── React, axios, useNavigate, icons
│   ├── OrgLogin.jsx ──────── React, axios, useNavigate, icons
│   ├── Register.jsx ──────── React, axios, useSearchParams, icons
│   ├── StudentDashboard.jsx ─ React, axios, useNavigate, icons
│   ├── OrgDashboard.jsx ──── React, icons
│   ├── Browse.jsx ────────── React, icons
│   ├── ContactSupport.jsx ── React, icons
│   ├── About.jsx ─────────── React
│   ├── ForStudents.jsx ───── React, Link, icons
│   └── ForOrganizations.jsx ─ React, Link, icons
└── components/
    ├── Navbar.jsx ────────── React, Link, useLocation, icons
    ├── Footer.jsx ────────── React, Link, icons
    ├── MatrixBackground.jsx ─ React, useEffect, useRef
    ├── JobBuddy.jsx ──────── React, motion, icons
    ├── ContactUs.jsx ─────── React, axios
    ├── ProtectedRoute.jsx ── React, Navigate, Outlet
    ├── AuthPromptModal.jsx ─ React, Link
    └── AnimationExamples.jsx ─ React, motion
```

---

## 🎯 **KEY TAKEAWAYS**

### **Most Used Libraries:**
1. **React** - Every frontend file (20+ files)
2. **Mongoose** - All models + database (9 files)
3. **React Router** - Navigation (14 files)
4. **Lucide Icons** - UI icons (10+ files)
5. **Express** - All routes (6 files)
6. **Axios** - API calls (5 files)

### **Security Libraries:**
- **bcrypt** - Password hashing (2 files)
- **JWT** - Authentication (2 files)
- **CORS** - API security (1 file)

### **Development Tools:**
- **dotenv** - Environment config (1 file)
- **nodemon** - Auto-restart (npm script)
- **Vite** - Build tool (config file)

**Your application uses libraries efficiently and follows best practices!** 🚀
