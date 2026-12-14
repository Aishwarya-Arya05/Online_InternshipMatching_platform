# React Router DOM - Complete Guide

## 🎯 **What is React Router DOM?**

**React Router DOM** is a library that enables **navigation** and **routing** in React applications. It allows you to create a **Single Page Application (SPA)** with multiple views/pages without refreshing the browser.

### **Why Do We Need It?**

Without React Router:
- ❌ Only one page/view
- ❌ No URL-based navigation
- ❌ Can't bookmark specific pages
- ❌ No browser back/forward buttons
- ❌ No deep linking

With React Router:
- ✅ Multiple pages in one app
- ✅ URL-based navigation (`/home`, `/about`, etc.)
- ✅ Bookmarkable URLs
- ✅ Browser history works
- ✅ Deep linking support
- ✅ Protected routes (authentication)

---

## 📦 **Installation**

```bash
npm install react-router-dom
```

---

## 🗺️ **How React Router DOM Works in Your Application**

### **1. Setup in `main.jsx` (Entry Point)**

```javascript
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </React.StrictMode>,
)
```

**Purpose:** `BrowserRouter` wraps your entire app and enables routing functionality.

---

### **2. Route Configuration in `App.jsx`**

```javascript
import { Routes, Route } from 'react-router-dom';

function App() {
    return (
        <>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/student-dashboard" element={<StudentDashboard />} />
                    <Route path="/org-dashboard" element={<OrgDashboard />} />
                </Route>
            </Routes>
            
            <JobBuddy />
        </>
    );
}
```

---

## 🧩 **Core Components & Hooks**

### **1. `<BrowserRouter>`**
**Purpose:** Enables routing in your app using HTML5 history API

**Location:** `main.jsx`

```javascript
<BrowserRouter>
    <App />
</BrowserRouter>
```

**What it does:**
- Keeps UI in sync with URL
- Enables browser back/forward buttons
- Manages navigation history

---

### **2. `<Routes>` and `<Route>`**
**Purpose:** Define which component to render for each URL path

**Location:** `App.jsx`

```javascript
<Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
</Routes>
```

**How it works:**
- `path="/"` → When URL is `http://localhost:3000/`, render `<Home />`
- `path="/about"` → When URL is `http://localhost:3000/about`, render `<About />`

---

### **3. `<Link>`**
**Purpose:** Navigate between pages without page reload

**Used in:** Navbar, Footer, Home, Login pages

```javascript
import { Link } from 'react-router-dom';

<Link to="/about">About Us</Link>
<Link to="/login">Login</Link>
```

**vs Regular `<a>` tag:**
```javascript
// ❌ BAD - Causes full page reload
<a href="/about">About</a>

// ✅ GOOD - No reload, instant navigation
<Link to="/about">About</Link>
```

---

### **4. `useNavigate()` Hook**
**Purpose:** Programmatic navigation (navigate from JavaScript code)

**Used in:** Login pages, Register, Navbar, StudentDashboard

```javascript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

// Navigate after login
const handleLogin = () => {
    // ... login logic
    navigate('/student-dashboard');
};

// Navigate with replace (no back button)
navigate('/login', { replace: true });

// Go back
navigate(-1);
```

**Real Example from StudentLogin.jsx:**
```javascript
const navigate = useNavigate();

const handleLogin = async (e) => {
    e.preventDefault();
    // ... API call
    if (response.ok) {
        navigate('/student-dashboard'); // Redirect after successful login
    }
};
```

---

### **5. `useLocation()` Hook**
**Purpose:** Get current location/URL information

**Used in:** Navbar, ProtectedRoute, Login pages

```javascript
import { useLocation } from 'react-router-dom';

const location = useLocation();

console.log(location.pathname);  // "/student-dashboard"
console.log(location.search);    // "?tab=applications"
console.log(location.state);     // { from: '/browse' }
```

**Real Example from Navbar.jsx:**
```javascript
const location = useLocation();

// Highlight active link
<Link 
    to="/about" 
    className={location.pathname === '/about' ? 'active' : ''}
>
    About
</Link>
```

---

### **6. `<Navigate>`**
**Purpose:** Redirect component (declarative navigation)

**Used in:** ProtectedRoute

```javascript
import { Navigate } from 'react-router-dom';

// Redirect if not authenticated
if (!userInfo) {
    return <Navigate to="/login" replace />;
}
```

**Real Example from ProtectedRoute.jsx:**
```javascript
const ProtectedRoute = () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    
    if (!userInfo || !userInfo.token) {
        // Redirect to login
        return <Navigate to="/login" replace />;
    }
    
    return <Outlet />; // Render protected routes
};
```

---

### **7. `<Outlet>`**
**Purpose:** Render child routes (for nested routing)

**Used in:** ProtectedRoute

```javascript
import { Outlet } from 'react-router-dom';

// Parent route
<Route element={<ProtectedRoute />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/profile" element={<Profile />} />
</Route>

// ProtectedRoute component
const ProtectedRoute = () => {
    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }
    return <Outlet />; // Renders Dashboard or Profile
};
```

---

### **8. `useSearchParams()` Hook**
**Purpose:** Read and modify URL query parameters

**Used in:** Register.jsx

```javascript
import { useSearchParams } from 'react-router-dom';

const [searchParams, setSearchParams] = useSearchParams();

// Read: /register?role=student
const role = searchParams.get('role'); // "student"

// Write: Change to /register?role=organization
setSearchParams({ role: 'organization' });
```

**Real Example from Register.jsx:**
```javascript
const [searchParams] = useSearchParams();

useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam) {
        setFormData(prev => ({ ...prev, role: roleParam }));
    }
}, [searchParams]);
```

---

## 🛡️ **Protected Routes Pattern**

### **Your Implementation:**

```javascript
// App.jsx
<Routes>
    {/* Public Routes */}
    <Route path="/login" element={<Login />} />
    
    {/* Protected Routes */}
    <Route element={<ProtectedRoute />}>
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/org-dashboard" element={<OrgDashboard />} />
    </Route>
</Routes>

// ProtectedRoute.jsx
const ProtectedRoute = () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    
    if (!userInfo || !userInfo.token) {
        return <Navigate to="/login" replace />;
    }
    
    return <Outlet />; // Render child routes if authenticated
};
```

**How it works:**
1. User tries to access `/student-dashboard`
2. `ProtectedRoute` checks if user is logged in
3. If **YES** → Render `<StudentDashboard />`
4. If **NO** → Redirect to `/login`

---

## 📍 **Your Application's Route Structure**

```
┌─ Public Routes (No Auth Required)
│  ├─ / (Home)
│  ├─ /about
│  ├─ /contact-support
│  ├─ /login
│  ├─ /student-login
│  ├─ /org-login
│  ├─ /register
│  ├─ /for-students
│  ├─ /for-organizations
│  └─ /animation-examples
│
└─ Protected Routes (Auth Required)
   ├─ /student-dashboard
   ├─ /org-dashboard
   └─ /browse
```

---

## 🔄 **Navigation Flow Examples**

### **Example 1: User Login Flow**
```
1. User visits → /login
2. Enters credentials
3. Clicks "Login"
4. useNavigate() → /student-dashboard
5. ProtectedRoute checks auth
6. If valid → Shows dashboard
7. If invalid → Redirects to /login
```

### **Example 2: Direct URL Access**
```
1. User types → /student-dashboard in browser
2. ProtectedRoute checks localStorage
3. No token found
4. <Navigate> redirects → /login
5. User logs in
6. navigate('/student-dashboard')
7. Dashboard loads
```

### **Example 3: Link Navigation**
```
1. User on Home page (/)
2. Clicks <Link to="/about">About</Link>
3. URL changes to /about (no reload!)
4. <About /> component renders
5. Browser back button works
```

---

## 🎨 **Complete Usage Examples from Your Code**

### **1. Navbar Active Link Highlighting**
```javascript
// Navbar.jsx
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();
    
    return (
        <nav>
            <Link 
                to="/" 
                className={location.pathname === '/' ? 'text-green-400' : 'text-gray-300'}
            >
                Home
            </Link>
            <Link 
                to="/about" 
                className={location.pathname === '/about' ? 'text-green-400' : 'text-gray-300'}
            >
                About
            </Link>
        </nav>
    );
};
```

### **2. Login with Redirect**
```javascript
// StudentLogin.jsx
import { useNavigate, useLocation } from 'react-router-dom';

const StudentLogin = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    const handleLogin = async (e) => {
        e.preventDefault();
        
        const response = await fetch('/api/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('userInfo', JSON.stringify(data));
            
            // Redirect to where user was trying to go, or dashboard
            const from = location.state?.from?.pathname || '/student-dashboard';
            navigate(from, { replace: true });
        }
    };
    
    return (
        <form onSubmit={handleLogin}>
            {/* form fields */}
        </form>
    );
};
```

### **3. Register with Query Params**
```javascript
// Register.jsx
import { useSearchParams } from 'react-router-dom';

const Register = () => {
    const [searchParams] = useSearchParams();
    const [formData, setFormData] = useState({
        role: searchParams.get('role') || 'student'
    });
    
    // URL: /register?role=organization
    // formData.role will be "organization"
};
```

---

## 🆚 **React Router DOM vs Traditional Multi-Page Apps**

| Feature | Traditional (MPA) | React Router (SPA) |
|---------|-------------------|-------------------|
| Page Load | Full reload | No reload |
| Speed | Slower | Instant |
| State | Lost on navigation | Preserved |
| SEO | Better (default) | Needs extra work |
| User Experience | Janky | Smooth |
| Back Button | Works | Works (with Router) |

---

## 📚 **Summary of Your Usage**

| Component/Hook | Files Using It | Purpose |
|----------------|----------------|---------|
| `BrowserRouter` | main.jsx | Enable routing |
| `Routes` & `Route` | App.jsx | Define routes |
| `Link` | 7 files | Navigation links |
| `useNavigate` | 4 files | Programmatic navigation |
| `useLocation` | 4 files | Get current URL |
| `Navigate` | ProtectedRoute | Redirect component |
| `Outlet` | ProtectedRoute | Render child routes |
| `useSearchParams` | Register | Query parameters |

---

## 🎯 **Key Takeaways**

1. **React Router DOM** enables multi-page navigation in SPAs
2. **`<Link>`** for declarative navigation (like `<a>` but better)
3. **`useNavigate()`** for programmatic navigation (from code)
4. **`useLocation()`** to know where you are
5. **Protected Routes** for authentication
6. **No page reloads** = faster, smoother UX
7. **Browser history** works perfectly

---

## 🚀 **Your Application Flow**

```
User Journey:
1. Visit / (Home) → <Home />
2. Click "Login" → <Link to="/student-login">
3. URL changes to /student-login → <StudentLogin />
4. Submit form → useNavigate('/student-dashboard')
5. ProtectedRoute checks auth → ✅ Authenticated
6. Render <StudentDashboard />
7. Click "Logout" → navigate('/login')
8. Back to login page
```

React Router DOM makes all of this seamless! 🎉
