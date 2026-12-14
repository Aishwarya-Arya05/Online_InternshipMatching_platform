# React Hooks Usage Documentation

## Overview
This document details all React hooks used in the frontend application, where they are used, and their purposes.

---

## 📊 Summary of Hooks Used

| Hook | Files Using It | Primary Purpose |
|------|----------------|-----------------|
| `useState` | 11 files | Managing component state |
| `useEffect` | 5 files | Side effects & lifecycle |
| `useRef` | 2 files | DOM references & persistent values |
| `useNavigate` | 2 files | Programmatic navigation (React Router) |

---

## 🎣 Detailed Hook Usage by File

### 1. **StudentDashboard.jsx**
**Hooks Used:** `useState`, `useEffect`, `useNavigate`

#### `useState` (14 instances)
```javascript
const [activeTab, setActiveTab] = useState('browse');
const [opportunities, setOpportunities] = useState([]);
const [loading, setLoading] = useState(true);
const [searchTerm, setSearchTerm] = useState('');
const [filterType, setFilterType] = useState('all');
const [filterCategory, setFilterCategory] = useState('all');
const [sortBy, setSortBy] = useState('match');
const [applications, setApplications] = useState([]);
const [appliedJobs, setAppliedJobs] = useState(new Set());
const [messages, setMessages] = useState([]);
const [showCVModal, setShowCVModal] = useState(false);
const [selectedJob, setSelectedJob] = useState(null);
const [cvFile, setCvFile] = useState(null);
const [cvFileName, setCvFileName] = useState('');
const [profile, setProfile] = useState({ /* profile object */ });
const [profileSaved, setProfileSaved] = useState(false);
```

**Purpose:**
- Tab navigation state
- Fetched data storage (opportunities, applications, messages)
- UI state (loading, modals, filters)
- Form state (CV upload, profile)

#### `useEffect` (2 instances)
```javascript
// 1. On component mount - fetch initial data
useEffect(() => {
    fetchOpportunities();
    loadApplications();
    loadProfile();
    loadMessages();
}, []);

// 2. On tab change - reload data
useEffect(() => {
    if (activeTab === 'applications') {
        loadApplications();
    } else if (activeTab === 'messages') {
        loadMessages();
    }
}, [activeTab]);
```

**Purpose:**
- Fetch opportunities, applications, and messages on mount
- Reload data when switching tabs

#### `useNavigate`
```javascript
const navigate = useNavigate();

const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
};
```

**Purpose:** Navigate to login page on logout

---

### 2. **OrgDashboard.jsx**
**Hooks Used:** `useState`, `useEffect` (via React.useEffect)

#### `useState` (9 instances)
```javascript
const [activeTab, setActiveTab] = useState('overview');
const [listings, setListings] = useState([]);
const [applicants, setApplicants] = useState([]);
const [approvedCandidates, setApprovedCandidates] = useState([]);
const [editingListing, setEditingListing] = useState(null);
const [showMessageModal, setShowMessageModal] = useState(false);
const [selectedCandidate, setSelectedCandidate] = useState(null);
const [messageForm, setMessageForm] = useState({ subject: '', message: '' });
const [jobForm, setJobForm] = useState({ /* job form fields */ });
const [orgProfile, setOrgProfile] = useState({ /* org profile fields */ });
```

**Purpose:**
- Tab navigation
- Job listings and applicant data
- Modal states (messaging, editing)
- Form states (job posting, messaging, profile)

#### `React.useEffect` (3 instances)
```javascript
// 1. On mount - load all data
React.useEffect(() => {
    loadListings();
    loadApplicants();
    loadApprovedCandidates();
    loadOrgProfile();
}, []);

// 2. Update job form company when profile changes
React.useEffect(() => {
    setJobForm(prev => ({
        ...prev,
        company: orgProfile.name
    }));
}, [orgProfile.name]);

// 3. Reload data when switching tabs
React.useEffect(() => {
    if (activeTab === 'applicants') {
        loadApplicants();
    } else if (activeTab === 'approved') {
        loadApprovedCandidates();
    }
}, [activeTab]);
```

**Purpose:**
- Load organization data on mount
- Sync job form with organization profile
- Reload applicants when switching tabs

---

### 3. **Home.jsx** (Landing Page)
**Hooks Used:** `useState`

#### `useState` (1 instance)
```javascript
const [showAuthModal, setShowAuthModal] = useState(false);
```

**Purpose:** Control authentication prompt modal visibility

---

### 4. **Register.jsx**
**Hooks Used:** `useState`, `useEffect`, `useNavigate`

#### `useState` (3 instances)
```javascript
const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
});
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);
```

**Purpose:**
- Registration form data
- Error messages
- Loading state during API calls

#### `useEffect`
```javascript
useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        const user = JSON.parse(userInfo);
        navigate(user.role === 'student' ? '/student-dashboard' : '/org-dashboard');
    }
}, [navigate]);
```

**Purpose:** Redirect if user is already logged in

#### `useNavigate`
```javascript
const navigate = useNavigate();
```

**Purpose:** Navigate to dashboard after successful registration

---

### 5. **StudentLogin.jsx**
**Hooks Used:** `useState`

#### `useState` (3 instances)
```javascript
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
```

**Purpose:** Login form state and error handling

---

### 6. **OrgLogin.jsx**
**Hooks Used:** `useState`

#### `useState` (3 instances)
```javascript
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
```

**Purpose:** Login form state and error handling

---

### 7. **ContactSupport.jsx**
**Hooks Used:** `useState`

#### `useState` (2 instances)
```javascript
const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
});
const [submitted, setSubmitted] = useState(false);
```

**Purpose:**
- Contact form data
- Submission success state

---

### 8. **Navbar.jsx**
**Hooks Used:** `useState`, `useEffect`

#### `useState` (2 instances)
```javascript
const [isScrolled, setIsScrolled] = useState(false);
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
```

**Purpose:**
- Track scroll position for navbar styling
- Mobile menu toggle state

#### `useEffect`
```javascript
useEffect(() => {
    const handleScroll = () => {
        setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

**Purpose:** Add/remove scroll event listener for navbar transparency effect

---

### 9. **MatrixBackground.jsx**
**Hooks Used:** `useEffect`, `useRef`

#### `useRef` (1 instance)
```javascript
const canvasRef = useRef(null);
```

**Purpose:** Reference to canvas element for Matrix rain animation

#### `useEffect`
```javascript
useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    // ... Matrix animation logic
    
    return () => cancelAnimationFrame(animationId);
}, []);
```

**Purpose:** Initialize and cleanup Matrix rain animation

---

### 10. **JobBuddy.jsx** (AI Chatbot)
**Hooks Used:** `useState`, `useRef`, `useEffect`

#### `useState` (4 instances)
```javascript
const [isOpen, setIsOpen] = useState(false);
const [messages, setMessages] = useState([/* initial messages */]);
const [inputMessage, setInputMessage] = useState('');
const [isTyping, setIsTyping] = useState(false);
```

**Purpose:**
- Chatbot open/close state
- Chat messages history
- User input
- Typing indicator

#### `useRef` (1 instance)
```javascript
const messagesEndRef = useRef(null);
```

**Purpose:** Auto-scroll to latest message

#### `useEffect`
```javascript
useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
}, [messages]);
```

**Purpose:** Scroll to bottom when new messages arrive

---

### 11. **ContactUs.jsx**
**Hooks Used:** `useState`

#### `useState` (2 instances)
```javascript
const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
});
const [isSubmitting, setIsSubmitting] = useState(false);
```

**Purpose:**
- Contact form data
- Submission loading state

---

## 🎯 Hook Usage Patterns

### **useState** - Most Common
Used in **all 11 components** for:
- ✅ Form data management
- ✅ UI state (modals, tabs, menus)
- ✅ API data storage
- ✅ Loading and error states

### **useEffect** - Side Effects
Used in **5 components** for:
- ✅ Data fetching on mount
- ✅ Event listeners (scroll, etc.)
- ✅ Cleanup functions
- ✅ Dependency-based re-renders

### **useRef** - DOM References
Used in **2 components** for:
- ✅ Canvas element reference (Matrix animation)
- ✅ Auto-scroll reference (Chatbot)

### **useNavigate** - Routing
Used in **2 components** for:
- ✅ Programmatic navigation
- ✅ Redirects after login/logout

---

## 📝 Best Practices Observed

1. ✅ **Proper cleanup** in useEffect (event listeners, animations)
2. ✅ **Dependency arrays** specified correctly
3. ✅ **State initialization** with appropriate default values
4. ✅ **Functional updates** for state that depends on previous state
5. ✅ **Ref usage** for non-reactive values (DOM elements)

---

## 🚀 Advanced Patterns Used

### 1. **Functional State Updates**
```javascript
setJobForm(prev => ({
    ...prev,
    company: orgProfile.name
}));
```

### 2. **Cleanup Functions**
```javascript
useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### 3. **Conditional Effects**
```javascript
useEffect(() => {
    if (activeTab === 'applications') {
        loadApplications();
    }
}, [activeTab]);
```

### 4. **Ref for Imperative Actions**
```javascript
messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
```

---

## 📚 Summary

Your application effectively uses React hooks following modern best practices:

- **11 components** use hooks
- **Total hook instances:** ~50+
- **Most used:** `useState` (state management)
- **Second most:** `useEffect` (side effects)
- **Specialized:** `useRef` (DOM refs), `useNavigate` (routing)

All hooks are used appropriately for their intended purposes! 🎉
