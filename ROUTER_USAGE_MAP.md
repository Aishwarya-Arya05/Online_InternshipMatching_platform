# React Router Usage Map - Your Application

## 📍 **Where Router is Used - Complete Breakdown**

---

## **1️⃣ SETUP & CONFIGURATION**

### **File: `client/src/main.jsx`** (Entry Point)
**Purpose:** Initialize Router for entire app

```javascript
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>  {/* ← Router starts here */}
            <App />
        </BrowserRouter>
    </React.StrictMode>,
)
```

**What it does:**
- ✅ Wraps entire application
- ✅ Enables routing throughout the app
- ✅ **Used ONCE** at the root level

---

### **File: `client/src/App.jsx`** (Route Definitions)
**Purpose:** Define all routes/pages

```javascript
import { Routes, Route } from 'react-router-dom';

function App() {
    return (
        <>
            <Routes>
                {/* PUBLIC ROUTES */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact-support" element={<ContactSupport />} />
                <Route path="/login" element={<Login />} />
                <Route path="/student-login" element={<StudentLogin />} />
                <Route path="/org-login" element={<OrgLogin />} />
                <Route path="/register" element={<Register />} />
                <Route path="/for-students" element={<ForStudents />} />
                <Route path="/for-organizations" element={<ForOrganizations />} />
                <Route path="/animation-examples" element={<AnimationExamples />} />

                {/* PROTECTED ROUTES */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/org-dashboard" element={<OrgDashboard />} />
                    <Route path="/student-dashboard" element={<StudentDashboard />} />
                    <Route path="/browse" element={<Browse />} />
                </Route>
            </Routes>

            <JobBuddy />
        </>
    );
}
```

**What it does:**
- ✅ Maps URLs to components
- ✅ Defines 13 routes total
- ✅ 10 public routes + 3 protected routes

---

## **2️⃣ NAVIGATION COMPONENTS**

### **File: `client/src/components/Navbar.jsx`**
**Router Used:** `Link`, `useLocation`, `useNavigate`

```javascript
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Highlight active link
    <Link 
        to="/" 
        className={location.pathname === '/' ? 'active' : ''}
    >
        Home
    </Link>

    <Link to="/about">About</Link>
    <Link to="/for-students">For Students</Link>
    <Link to="/for-organizations">For Organizations</Link>
    <Link to="/contact-support">Contact</Link>

    // Logout navigation
    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };
};
```

**What it does:**
- ✅ Navigation menu links
- ✅ Highlights current page
- ✅ Logout redirect

---

### **File: `client/src/components/Footer.jsx`**
**Router Used:** `Link`

```javascript
import { Link } from 'react-router-dom';

<Link to="/about">About</Link>
<Link to="/contact-support">Contact</Link>
<Link to="/for-students">For Students</Link>
<Link to="/for-organizations">For Organizations</Link>
```

**What it does:**
- ✅ Footer navigation links

---

### **File: `client/src/components/AuthPromptModal.jsx`**
**Router Used:** `Link`

```javascript
import { Link } from 'react-router-dom';

<Link to="/student-login">Sign In</Link>
<Link to="/register">Sign Up</Link>
```

**What it does:**
- ✅ Modal with login/register links

---

## **3️⃣ PAGE COMPONENTS**

### **File: `client/src/pages/Home.jsx`**
**Router Used:** `Link`

```javascript
import { Link } from 'react-router-dom';

<Link to="/register?role=student">Get Started</Link>
<Link to="/for-students">Learn More</Link>
<Link to="/browse">View All Opportunities</Link>
```

**What it does:**
- ✅ Call-to-action buttons
- ✅ Navigation to registration
- ✅ Browse opportunities link

---

### **File: `client/src/pages/Login.jsx`**
**Router Used:** `Link`

```javascript
import { Link } from 'react-router-dom';

<Link to="/student-login">Student Login</Link>
<Link to="/org-login">Organization Login</Link>
<Link to="/register">Create Account</Link>
```

**What it does:**
- ✅ Choose login type
- ✅ Link to registration

---

### **File: `client/src/pages/StudentLogin.jsx`**
**Router Used:** `Link`, `useNavigate`, `useLocation`

```javascript
import { Link, useNavigate, useLocation } from 'react-router-dom';

const StudentLogin = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogin = async (e) => {
        // ... login logic
        if (response.ok) {
            // Redirect after successful login
            const from = location.state?.from?.pathname || '/student-dashboard';
            navigate(from, { replace: true });
        }
    };

    return (
        <form onSubmit={handleLogin}>
            {/* ... */}
            <Link to="/register">Don't have an account? Register</Link>
        </form>
    );
};
```

**What it does:**
- ✅ Login form submission
- ✅ Redirect to dashboard after login
- ✅ Remember where user was trying to go
- ✅ Link to registration

---

### **File: `client/src/pages/OrgLogin.jsx`**
**Router Used:** `Link`, `useNavigate`, `useLocation`

```javascript
import { Link, useNavigate, useLocation } from 'react-router-dom';

const OrgLogin = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogin = async (e) => {
        // ... login logic
        if (response.ok) {
            navigate('/org-dashboard', { replace: true });
        }
    };

    return (
        <form onSubmit={handleLogin}>
            {/* ... */}
            <Link to="/register?role=organization">Create Organization Account</Link>
        </form>
    );
};
```

**What it does:**
- ✅ Organization login
- ✅ Redirect to org dashboard
- ✅ Link to registration with role parameter

---

### **File: `client/src/pages/Register.jsx`**
**Router Used:** `Link`, `useNavigate`, `useSearchParams`

```javascript
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

const Register = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // Read role from URL: /register?role=student
    useEffect(() => {
        const roleParam = searchParams.get('role');
        if (roleParam) {
            setFormData(prev => ({ ...prev, role: roleParam }));
        }
    }, [searchParams]);

    const handleSubmit = async (e) => {
        // ... registration logic
        if (response.ok) {
            // Redirect based on role
            if (data.role === 'student') {
                navigate('/student-dashboard');
            } else {
                navigate('/org-dashboard');
            }
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* ... */}
            <Link to="/student-login">Already have an account? Login</Link>
        </form>
    );
};
```

**What it does:**
- ✅ Read role from URL query parameter
- ✅ Redirect to appropriate dashboard
- ✅ Link to login page

---

### **File: `client/src/pages/StudentDashboard.jsx`**
**Router Used:** `useNavigate`

```javascript
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <div>
            {/* Dashboard content */}
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};
```

**What it does:**
- ✅ Logout functionality
- ✅ Redirect to login page

---

### **File: `client/src/pages/ForStudents.jsx`**
**Router Used:** `Link`

```javascript
import { Link } from 'react-router-dom';

<Link to="/register?role=student">Get Started</Link>
<Link to="/student-login">Login</Link>
```

**What it does:**
- ✅ Call-to-action buttons
- ✅ Registration with student role

---

### **File: `client/src/pages/ForOrganizations.jsx`**
**Router Used:** `Link`

```javascript
import { Link } from 'react-router-dom';

<Link to="/register?role=organization">Get Started</Link>
<Link to="/org-login">Login</Link>
```

**What it does:**
- ✅ Call-to-action buttons
- ✅ Registration with organization role

---

## **4️⃣ AUTHENTICATION & PROTECTION**

### **File: `client/src/components/ProtectedRoute.jsx`**
**Router Used:** `Navigate`, `Outlet`, `useLocation`

```javascript
import { Navigate, Outlet, useLocation } from 'react-router-dom';

const ProtectedRoute = () => {
    const location = useLocation();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    if (!userInfo || !userInfo.token) {
        // Redirect to login, save attempted location
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Render child routes if authenticated
    return <Outlet />;
};
```

**What it does:**
- ✅ Check if user is logged in
- ✅ Redirect to login if not authenticated
- ✅ Remember where user was trying to go
- ✅ Render protected pages if authenticated

---

## **📊 SUMMARY TABLE**

| File | Router Components/Hooks Used | Purpose |
|------|------------------------------|---------|
| **main.jsx** | `BrowserRouter` | Initialize routing |
| **App.jsx** | `Routes`, `Route` | Define all routes |
| **Navbar.jsx** | `Link`, `useLocation`, `useNavigate` | Navigation menu |
| **Footer.jsx** | `Link` | Footer links |
| **AuthPromptModal.jsx** | `Link` | Modal links |
| **Home.jsx** | `Link` | Landing page CTAs |
| **Login.jsx** | `Link` | Login type selection |
| **StudentLogin.jsx** | `Link`, `useNavigate`, `useLocation` | Student login & redirect |
| **OrgLogin.jsx** | `Link`, `useNavigate`, `useLocation` | Org login & redirect |
| **Register.jsx** | `Link`, `useNavigate`, `useSearchParams` | Registration & redirect |
| **StudentDashboard.jsx** | `useNavigate` | Logout redirect |
| **ForStudents.jsx** | `Link` | Student landing page |
| **ForOrganizations.jsx** | `Link` | Org landing page |
| **ProtectedRoute.jsx** | `Navigate`, `Outlet`, `useLocation` | Route protection |

---

## **🎯 USAGE BY COMPONENT TYPE**

### **`<Link>` - Used in 9 files**
- Navbar.jsx
- Footer.jsx
- AuthPromptModal.jsx
- Home.jsx
- Login.jsx
- StudentLogin.jsx
- OrgLogin.jsx
- Register.jsx
- ForStudents.jsx
- ForOrganizations.jsx

**Purpose:** Clickable navigation links

---

### **`useNavigate()` - Used in 4 files**
- Navbar.jsx
- StudentLogin.jsx
- OrgLogin.jsx
- Register.jsx
- StudentDashboard.jsx

**Purpose:** Programmatic navigation (after form submission, logout, etc.)

---

### **`useLocation()` - Used in 4 files**
- Navbar.jsx
- StudentLogin.jsx
- OrgLogin.jsx
- ProtectedRoute.jsx

**Purpose:** Get current URL, highlight active links, save redirect location

---

### **`useSearchParams()` - Used in 1 file**
- Register.jsx

**Purpose:** Read URL query parameters (role=student/organization)

---

### **`<Navigate>` - Used in 1 file**
- ProtectedRoute.jsx

**Purpose:** Redirect component for authentication

---

### **`<Outlet>` - Used in 1 file**
- ProtectedRoute.jsx

**Purpose:** Render child protected routes

---

## **🔄 COMPLETE NAVIGATION FLOW**

```
User Journey Example:

1. User visits: http://localhost:3000/
   → BrowserRouter active
   → Routes matches path="/"
   → Renders <Home />

2. User clicks: <Link to="/register?role=student">
   → URL changes to: /register?role=student
   → Routes matches path="/register"
   → Renders <Register />
   → useSearchParams() reads role=student

3. User submits registration form
   → handleSubmit() runs
   → navigate('/student-dashboard') executes
   → URL changes to: /student-dashboard

4. ProtectedRoute checks authentication
   → userInfo exists? YES
   → <Outlet /> renders <StudentDashboard />

5. User clicks logout
   → handleLogout() runs
   → navigate('/login') executes
   → URL changes to: /login
   → Renders <Login />
```

---

## **📝 KEY TAKEAWAYS**

1. **Router is initialized ONCE** in `main.jsx`
2. **Routes are defined ONCE** in `App.jsx`
3. **Navigation is used EVERYWHERE:**
   - `<Link>` for buttons/links (9 files)
   - `useNavigate()` for programmatic navigation (4 files)
   - `useLocation()` for current URL info (4 files)
4. **Protection is centralized** in `ProtectedRoute.jsx`
5. **Total files using Router:** 14 files

---

## **🎨 VISUAL MAP**

```
main.jsx (BrowserRouter)
    │
    └── App.jsx (Routes & Route)
            │
            ├── Public Routes
            │   ├── Home.jsx (Link)
            │   ├── Login.jsx (Link)
            │   ├── StudentLogin.jsx (Link, useNavigate, useLocation)
            │   ├── OrgLogin.jsx (Link, useNavigate, useLocation)
            │   ├── Register.jsx (Link, useNavigate, useSearchParams)
            │   ├── ForStudents.jsx (Link)
            │   └── ForOrganizations.jsx (Link)
            │
            └── Protected Routes (ProtectedRoute.jsx)
                ├── StudentDashboard.jsx (useNavigate)
                ├── OrgDashboard.jsx
                └── Browse.jsx

Components used across pages:
├── Navbar.jsx (Link, useLocation, useNavigate)
├── Footer.jsx (Link)
└── AuthPromptModal.jsx (Link)
```

---

**Router is the backbone of your entire navigation system!** 🚀
