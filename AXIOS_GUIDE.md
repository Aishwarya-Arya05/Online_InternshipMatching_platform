# Axios - Complete Guide

## 🌐 **What is Axios?**

**Axios** is a popular JavaScript library for making **HTTP requests** (API calls) from the browser or Node.js.

### **Simple Analogy:**
Think of Axios as a **messenger** that:
- 📤 Sends requests to your backend server
- 📥 Receives responses back
- 📦 Handles data in a clean, easy way

---

## 🎯 **Why Use Axios?**

### **❌ Without Axios (Using fetch):**
```javascript
fetch('http://localhost:5000/api/users/login', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
})
.then(response => {
    if (!response.ok) throw new Error('Login failed');
    return response.json();
})
.then(data => {
    console.log(data);
})
.catch(error => {
    console.error(error);
});
```

### **✅ With Axios:**
```javascript
axios.post('http://localhost:5000/api/users/login', { email, password })
    .then(response => {
        console.log(response.data);
    })
    .catch(error => {
        console.error(error.response.data);
    });
```

**Much cleaner!** 🎉

---

## 📦 **Installation**

```bash
npm install axios
```

---

## 🔍 **Where You're Using Axios (5 files)**

### **1. StudentLogin.jsx** (Line 5, 18)
```javascript
import axios from 'axios';

const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const res = await axios.post('http://localhost:5000/api/users/login', formData);
        
        if (res.data.role !== 'student') {
            setError('Not a student account');
            return;
        }
        
        localStorage.setItem('userInfo', JSON.stringify(res.data));
        navigate('/student-dashboard');
    } catch (err) {
        setError(err.response?.data?.message || 'Login failed');
    }
};
```

**What it does:**
- Sends POST request to login endpoint
- Sends email & password in request body
- Receives user data in response
- Handles errors if login fails

---

### **2. OrgLogin.jsx** (Similar to StudentLogin)
```javascript
const res = await axios.post('http://localhost:5000/api/users/login', formData);

if (res.data.role !== 'organization') {
    setError('Not an organization account');
    return;
}
```

---

### **3. Register.jsx**
```javascript
const res = await axios.post('http://localhost:5000/api/users/register', {
    name: formData.name,
    email: formData.email,
    password: formData.password,
    role: formData.role
});

localStorage.setItem('userInfo', JSON.stringify(res.data));
```

**What it does:**
- Sends POST request to register endpoint
- Creates new user account
- Receives user data + token

---

### **4. StudentDashboard.jsx**
```javascript
// Fetch opportunities
const res = await axios.get('http://localhost:5000/api/internships');
const backendJobs = res.data || [];

// Update profile
await axios.put(`http://localhost:5000/api/users/profile/${userId}`, profile, {
    headers: {
        'Authorization': `Bearer ${token}`
    }
});

// Submit application
await axios.post('http://localhost:5000/api/internships/apply', {
    internshipId: job._id,
    studentId: userId,
    cvData: cvBase64
}, {
    headers: {
        'Authorization': `Bearer ${token}`
    }
});
```

**What it does:**
- GET: Fetch internship listings
- PUT: Update student profile
- POST: Submit job application

---

### **5. ContactUs.jsx**
```javascript
const response = await axios.post('http://localhost:5000/api/contact', formData);
```

**What it does:**
- Sends contact form data to backend

---

## 📚 **HTTP Methods Explained**

### **GET - Retrieve Data**
```javascript
// Get all internships
const response = await axios.get('http://localhost:5000/api/internships');
console.log(response.data); // Array of internships

// Get specific internship
const response = await axios.get('http://localhost:5000/api/internships/123');
console.log(response.data); // Single internship object
```

**Use for:** Fetching data, reading information

---

### **POST - Create New Data**
```javascript
// Create new user
const response = await axios.post('http://localhost:5000/api/users/register', {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
});
console.log(response.data); // New user object
```

**Use for:** Creating accounts, submitting forms, uploading data

---

### **PUT - Update Existing Data**
```javascript
// Update user profile
const response = await axios.put('http://localhost:5000/api/users/profile/123', {
    name: 'John Smith',
    bio: 'Updated bio'
});
console.log(response.data); // Updated user object
```

**Use for:** Updating profiles, editing data

---

### **DELETE - Remove Data**
```javascript
// Delete internship listing
const response = await axios.delete('http://localhost:5000/api/internships/123');
console.log(response.data); // Success message
```

**Use for:** Deleting accounts, removing listings

---

## 🎨 **Axios Features**

### **1. Automatic JSON Transformation**
```javascript
// Axios automatically converts to JSON
axios.post('/api/users', { name: 'John' });

// fetch requires manual conversion
fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'John' })
});
```

---

### **2. Request/Response Interceptors**
```javascript
// Add token to all requests automatically
axios.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle errors globally
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response.status === 401) {
            // Redirect to login
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);
```

---

### **3. Request Cancellation**
```javascript
const CancelToken = axios.CancelToken;
const source = CancelToken.source();

axios.get('/api/data', {
    cancelToken: source.token
});

// Cancel request
source.cancel('Request cancelled');
```

---

### **4. Timeout**
```javascript
axios.get('/api/data', {
    timeout: 5000 // 5 seconds
});
```

---

### **5. Progress Tracking**
```javascript
axios.post('/api/upload', formData, {
    onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
        );
        console.log(`Upload: ${percentCompleted}%`);
    }
});
```

---

## 🔄 **Request Flow in Your App**

### **Example: Student Login**

```
1. User enters email & password
   ↓
2. Clicks "Sign In"
   ↓
3. handleSubmit() runs
   ↓
4. axios.post() sends request:
   {
     method: 'POST',
     url: 'http://localhost:5000/api/users/login',
     data: { email: 'student@example.com', password: '123456' }
   }
   ↓
5. Backend receives request
   ↓
6. Backend validates credentials
   ↓
7. Backend sends response:
   {
     status: 200,
     data: {
       _id: '123',
       name: 'John Doe',
       email: 'student@example.com',
       role: 'student',
       token: 'jwt_token_here'
     }
   }
   ↓
8. Axios receives response
   ↓
9. res.data contains user info
   ↓
10. Save to localStorage
   ↓
11. Navigate to dashboard
```

---

## 📊 **Response Object Structure**

```javascript
const response = await axios.get('/api/data');

console.log(response.data);       // Response body (your data)
console.log(response.status);     // HTTP status code (200, 404, etc.)
console.log(response.statusText); // Status message ("OK", "Not Found")
console.log(response.headers);    // Response headers
console.log(response.config);     // Request configuration
```

---

## ⚠️ **Error Handling**

### **Your Current Pattern:**
```javascript
try {
    const res = await axios.post('/api/login', formData);
    // Success
    console.log(res.data);
} catch (err) {
    // Error
    setError(err.response?.data?.message || 'Login failed');
}
```

### **Error Object Structure:**
```javascript
catch (error) {
    if (error.response) {
        // Server responded with error status
        console.log(error.response.data);    // Error message from server
        console.log(error.response.status);  // 400, 401, 404, 500, etc.
        console.log(error.response.headers);
    } else if (error.request) {
        // Request made but no response
        console.log('No response from server');
    } else {
        // Error setting up request
        console.log('Error:', error.message);
    }
}
```

---

## 🚀 **Advanced Patterns for Your App**

### **1. Create Axios Instance**
```javascript
// Create api.js
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token automatically
api.interceptors.request.use(config => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (userInfo?.token) {
        config.headers.Authorization = `Bearer ${userInfo.token}`;
    }
    return config;
});

export default api;

// Usage in components:
import api from './api';

const response = await api.post('/users/login', formData);
const internships = await api.get('/internships');
```

---

### **2. API Service Layer**
```javascript
// services/authService.js
import api from './api';

export const authService = {
    login: async (email, password) => {
        const response = await api.post('/users/login', { email, password });
        return response.data;
    },
    
    register: async (userData) => {
        const response = await api.post('/users/register', userData);
        return response.data;
    },
    
    logout: () => {
        localStorage.removeItem('userInfo');
    }
};

// Usage in components:
import { authService } from './services/authService';

const handleLogin = async () => {
    try {
        const data = await authService.login(email, password);
        localStorage.setItem('userInfo', JSON.stringify(data));
        navigate('/dashboard');
    } catch (error) {
        setError(error.response?.data?.message);
    }
};
```

---

## 🆚 **Axios vs Fetch**

| Feature | Axios | Fetch |
|---------|-------|-------|
| **JSON parsing** | Automatic | Manual |
| **Error handling** | Better | Basic |
| **Request cancellation** | Built-in | AbortController |
| **Progress tracking** | Built-in | Not built-in |
| **Interceptors** | Yes | No |
| **Browser support** | Older browsers | Modern only |
| **Size** | ~13KB | Built-in |
| **Syntax** | Cleaner | More verbose |

---

## 📝 **Common Patterns in Your App**

### **Pattern 1: Login/Register**
```javascript
const res = await axios.post('http://localhost:5000/api/users/login', formData);
localStorage.setItem('userInfo', JSON.stringify(res.data));
navigate('/dashboard');
```

### **Pattern 2: Fetch Data**
```javascript
const res = await axios.get('http://localhost:5000/api/internships');
setOpportunities(res.data);
```

### **Pattern 3: Authenticated Request**
```javascript
const token = localStorage.getItem('token');
await axios.put('/api/users/profile', profileData, {
    headers: { 'Authorization': `Bearer ${token}` }
});
```

### **Pattern 4: Error Handling**
```javascript
try {
    const res = await axios.post('/api/endpoint', data);
} catch (err) {
    setError(err.response?.data?.message || 'Operation failed');
}
```

---

## 🎯 **Summary**

### **What is Axios?**
- HTTP client library for making API requests
- Cleaner syntax than fetch
- Automatic JSON handling
- Better error handling

### **Your Usage:**
- **5 files** use Axios
- **Login/Register:** POST requests
- **Fetch data:** GET requests
- **Update profile:** PUT requests
- **Submit applications:** POST requests

### **Key Benefits:**
- ✅ Automatic JSON transformation
- ✅ Better error handling
- ✅ Interceptors for auth
- ✅ Request cancellation
- ✅ Progress tracking

### **HTTP Methods You Use:**
- **GET:** Fetch internships
- **POST:** Login, register, submit applications
- **PUT:** Update profile

---

## 🚀 **Recommended Improvements**

1. **Create API instance** (centralized config)
2. **Add interceptors** (auto-add auth token)
3. **Create service layer** (separate API logic)
4. **Better error handling** (global error handler)
5. **Loading states** (show spinners during requests)

Axios makes talking to your backend server easy and clean! 🎉
