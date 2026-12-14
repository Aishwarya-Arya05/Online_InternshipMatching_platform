# Complete React Hooks Guide

## 📚 **All React Hooks Overview**

React provides **15 built-in hooks**. Let's cover them all!

---

## ✅ **Hooks You're Currently Using (5)**

### **1. useState** ⭐ Most Used
**Purpose:** Add state to functional components

**Your Usage:** 11 files

```javascript
import { useState } from 'react';

const [count, setCount] = useState(0);
const [name, setName] = useState('');
const [isOpen, setIsOpen] = useState(false);
```

**When to use:**
- Store component data that changes
- Form inputs
- Toggle states (modals, menus)
- Any data that triggers re-render

---

### **2. useEffect** ⭐ Very Common
**Purpose:** Handle side effects (data fetching, subscriptions, timers)

**Your Usage:** 5 files

```javascript
import { useEffect } from 'react';

// Run once on mount
useEffect(() => {
    fetchData();
}, []);

// Run when dependencies change
useEffect(() => {
    console.log('Count changed:', count);
}, [count]);

// Cleanup function
useEffect(() => {
    const timer = setInterval(() => {}, 1000);
    return () => clearInterval(timer); // Cleanup
}, []);
```

**When to use:**
- Fetch data from API
- Subscribe to events
- Set up timers
- Update document title
- Add/remove event listeners

---

### **3. useRef** ⭐ Common
**Purpose:** Access DOM elements or store mutable values

**Your Usage:** 2 files (MatrixBackground, JobBuddy)

```javascript
import { useRef } from 'react';

// DOM reference
const inputRef = useRef(null);
inputRef.current.focus();

// Mutable value (doesn't trigger re-render)
const countRef = useRef(0);
countRef.current += 1;
```

**When to use:**
- Access DOM elements directly
- Store values that don't need re-render
- Previous state values
- Animation IDs

---

### **4. useNavigate** (React Router)
**Purpose:** Programmatic navigation

**Your Usage:** 5 files

```javascript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

navigate('/dashboard');
navigate(-1); // Go back
navigate('/login', { replace: true });
```

---

### **5. useLocation** (React Router)
**Purpose:** Get current URL information

**Your Usage:** 4 files

```javascript
import { useLocation } from 'react-router-dom';

const location = useLocation();
console.log(location.pathname); // "/dashboard"
console.log(location.search); // "?tab=profile"
```

---

## 🆕 **Hooks You Should Consider Using**

### **6. useMemo** ⭐ Performance
**Purpose:** Memoize expensive calculations

**Your Usage:** 0 files (should add!)

```javascript
import { useMemo } from 'react';

const expensiveValue = useMemo(() => {
    return items.filter(item => item.active).sort();
}, [items]); // Only recalculate when items changes
```

**Where to add in your app:**
- ✅ StudentDashboard: Profile completion calculation
- ✅ StudentDashboard: Filtered opportunities
- ✅ OrgDashboard: Stats calculation

---

### **7. useCallback** ⭐ Performance
**Purpose:** Memoize functions (prevent recreation)

**Your Usage:** 0 files (could add)

```javascript
import { useCallback } from 'react';

const handleClick = useCallback(() => {
    doSomething(a, b);
}, [a, b]); // Only recreate when a or b changes
```

**When to use:**
- Passing callbacks to optimized child components
- Dependencies in useEffect
- Event handlers passed as props

**Example for your app:**
```javascript
// StudentDashboard.jsx
const handleApply = useCallback((job) => {
    if (appliedJobs.has(job._id)) {
        alert('Already applied!');
        return;
    }
    setSelectedJob(job);
    setShowCVModal(true);
}, [appliedJobs]);
```

---

### **8. useReducer** ⭐ Complex State
**Purpose:** Alternative to useState for complex state logic

**Your Usage:** 0 files (could add for complex forms)

```javascript
import { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
    switch (action.type) {
        case 'increment':
            return { count: state.count + 1 };
        case 'decrement':
            return { count: state.count - 1 };
        default:
            return state;
    }
}

const [state, dispatch] = useReducer(reducer, initialState);

dispatch({ type: 'increment' });
```

**When to use:**
- Complex state with multiple sub-values
- State transitions depend on previous state
- Redux-like pattern

**Example for your app:**
```javascript
// OrgDashboard.jsx - Could use for job form
const jobFormReducer = (state, action) => {
    switch (action.type) {
        case 'UPDATE_FIELD':
            return { ...state, [action.field]: action.value };
        case 'ADD_SKILL':
            return { ...state, skills: [...state.skills, action.skill] };
        case 'RESET':
            return initialJobForm;
        default:
            return state;
    }
};

const [jobForm, dispatch] = useReducer(jobFormReducer, initialJobForm);
```

---

### **9. useContext** ⭐ State Management
**Purpose:** Share data across components without prop drilling

**Your Usage:** 0 files (could add for user auth)

```javascript
import { createContext, useContext } from 'react';

// Create context
const UserContext = createContext();

// Provider
function App() {
    const [user, setUser] = useState(null);
    return (
        <UserContext.Provider value={{ user, setUser }}>
            <Dashboard />
        </UserContext.Provider>
    );
}

// Consumer
function Dashboard() {
    const { user, setUser } = useContext(UserContext);
    return <div>Welcome {user.name}</div>;
}
```

**Where to add in your app:**
```javascript
// Create AuthContext.jsx
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState(() => 
        JSON.parse(localStorage.getItem('userInfo'))
    );

    const login = (data) => {
        setUserInfo(data);
        localStorage.setItem('userInfo', JSON.stringify(data));
    };

    const logout = () => {
        setUserInfo(null);
        localStorage.removeItem('userInfo');
    };

    return (
        <AuthContext.Provider value={{ userInfo, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// Then in any component:
const { userInfo, logout } = useContext(AuthContext);
```

---

## 🔧 **Advanced/Specialized Hooks**

### **10. useLayoutEffect**
**Purpose:** Like useEffect but runs synchronously after DOM mutations

```javascript
import { useLayoutEffect } from 'react';

useLayoutEffect(() => {
    // Measure DOM before browser paints
    const height = divRef.current.offsetHeight;
}, []);
```

**When to use:**
- Measure DOM elements
- Synchronous DOM updates
- Prevent visual flicker

**Difference from useEffect:**
- `useEffect`: Runs **after** browser paint (async)
- `useLayoutEffect`: Runs **before** browser paint (sync)

---

### **11. useImperativeHandle**
**Purpose:** Customize ref value exposed to parent

```javascript
import { useImperativeHandle, forwardRef } from 'react';

const FancyInput = forwardRef((props, ref) => {
    const inputRef = useRef();
    
    useImperativeHandle(ref, () => ({
        focus: () => inputRef.current.focus(),
        clear: () => inputRef.current.value = ''
    }));

    return <input ref={inputRef} />;
});
```

**When to use:**
- Custom component APIs
- Exposing methods to parent
- Library components

---

### **12. useDebugValue**
**Purpose:** Display custom label in React DevTools

```javascript
import { useDebugValue } from 'react';

function useCustomHook(value) {
    useDebugValue(value ? 'Online' : 'Offline');
    return value;
}
```

**When to use:**
- Custom hooks debugging
- Development only

---

### **13. useId** (React 18+)
**Purpose:** Generate unique IDs for accessibility

```javascript
import { useId } from 'react';

function Form() {
    const id = useId();
    return (
        <>
            <label htmlFor={id}>Name:</label>
            <input id={id} type="text" />
        </>
    );
}
```

**When to use:**
- Form labels and inputs
- Accessibility attributes
- Unique keys

---

### **14. useTransition** (React 18+)
**Purpose:** Mark state updates as non-urgent

```javascript
import { useTransition } from 'react';

const [isPending, startTransition] = useTransition();

startTransition(() => {
    setSearchTerm(value); // Non-urgent update
});

{isPending && <Spinner />}
```

**When to use:**
- Expensive state updates
- Search/filter operations
- Keep UI responsive

**Could use in your app:**
```javascript
// StudentDashboard.jsx - Search
const [isPending, startTransition] = useTransition();

const handleSearch = (value) => {
    startTransition(() => {
        setSearchTerm(value); // Won't block typing
    });
};
```

---

### **15. useDeferredValue** (React 18+)
**Purpose:** Defer updating a value

```javascript
import { useDeferredValue } from 'react';

const deferredQuery = useDeferredValue(query);

// Use deferredQuery for expensive operations
const results = useMemo(() => 
    searchData(deferredQuery), 
    [deferredQuery]
);
```

**When to use:**
- Keep input responsive
- Defer expensive renders
- Alternative to debouncing

---

## 📊 **Hooks Comparison Table**

| Hook | Purpose | Your Usage | Should Add? |
|------|---------|------------|-------------|
| **useState** | State management | ✅ 11 files | Already using |
| **useEffect** | Side effects | ✅ 5 files | Already using |
| **useRef** | DOM refs, mutable values | ✅ 2 files | Already using |
| **useMemo** | Memoize values | ❌ 0 files | ⭐ **YES** |
| **useCallback** | Memoize functions | ❌ 0 files | ⭐ **YES** |
| **useReducer** | Complex state | ❌ 0 files | Maybe |
| **useContext** | Global state | ❌ 0 files | ⭐ **YES** |
| **useLayoutEffect** | Sync DOM updates | ❌ 0 files | Rarely needed |
| **useImperativeHandle** | Custom ref API | ❌ 0 files | Rarely needed |
| **useDebugValue** | DevTools labels | ❌ 0 files | Dev only |
| **useId** | Unique IDs | ❌ 0 files | Nice to have |
| **useTransition** | Non-urgent updates | ❌ 0 files | Maybe |
| **useDeferredValue** | Defer values | ❌ 0 files | Maybe |

---

## 🎯 **Recommended Additions for Your App**

### **Priority 1: Must Add**

#### **1. useContext for Authentication**
```javascript
// Create contexts/AuthContext.jsx
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState(() => 
        JSON.parse(localStorage.getItem('userInfo'))
    );

    const login = (data) => {
        setUserInfo(data);
        localStorage.setItem('userInfo', JSON.stringify(data));
    };

    const logout = () => {
        setUserInfo(null);
        localStorage.removeItem('userInfo');
    };

    return (
        <AuthContext.Provider value={{ userInfo, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

// Usage in any component:
const { userInfo, logout } = useAuth();
```

**Benefits:**
- ✅ No more `localStorage.getItem('userInfo')` everywhere
- ✅ Centralized auth logic
- ✅ Easier to manage

---

#### **2. useMemo for Performance**
```javascript
// StudentDashboard.jsx
const filteredOpportunities = useMemo(() => {
    return opportunities
        .filter(/* filter logic */)
        .sort(/* sort logic */);
}, [opportunities, searchTerm, filterType, sortBy]);
```

**Benefits:**
- ✅ Faster filtering/sorting
- ✅ Better performance with large lists

---

#### **3. useCallback for Event Handlers**
```javascript
// StudentDashboard.jsx
const handleApply = useCallback((job) => {
    setSelectedJob(job);
    setShowCVModal(true);
}, []);
```

**Benefits:**
- ✅ Prevent unnecessary re-renders
- ✅ Better performance

---

### **Priority 2: Nice to Have**

#### **4. useReducer for Complex Forms**
```javascript
// OrgDashboard.jsx - Job form
const [jobForm, dispatch] = useReducer(jobFormReducer, initialState);
```

**Benefits:**
- ✅ Cleaner form logic
- ✅ Easier to test
- ✅ Better for complex state

---

#### **5. useTransition for Search**
```javascript
// StudentDashboard.jsx
const [isPending, startTransition] = useTransition();

const handleSearch = (value) => {
    startTransition(() => setSearchTerm(value));
};
```

**Benefits:**
- ✅ Keeps typing responsive
- ✅ Better UX for search

---

## 🚀 **Implementation Roadmap**

### **Week 1: Essential Performance**
1. Add `useMemo` to StudentDashboard (filtering)
2. Add `useMemo` to OrgDashboard (stats)
3. Add `useCallback` to event handlers

### **Week 2: Better State Management**
4. Create `AuthContext` with `useContext`
5. Refactor all auth-related code to use context

### **Week 3: Advanced Features**
6. Add `useReducer` for complex forms
7. Add `useTransition` for search
8. Add `useId` for form accessibility

---

## 📚 **Quick Reference**

### **State Management**
- `useState` - Simple state
- `useReducer` - Complex state
- `useContext` - Global state

### **Performance**
- `useMemo` - Cache values
- `useCallback` - Cache functions

### **Side Effects**
- `useEffect` - Async effects
- `useLayoutEffect` - Sync effects

### **Refs**
- `useRef` - DOM refs, mutable values
- `useImperativeHandle` - Custom ref API

### **React 18**
- `useTransition` - Non-urgent updates
- `useDeferredValue` - Defer values
- `useId` - Unique IDs

### **Debugging**
- `useDebugValue` - DevTools labels

---

## 🎓 **Learning Resources**

1. **Official Docs:** https://react.dev/reference/react
2. **useState:** https://react.dev/reference/react/useState
3. **useEffect:** https://react.dev/reference/react/useEffect
4. **useMemo:** https://react.dev/reference/react/useMemo
5. **useContext:** https://react.dev/reference/react/useContext

---

## ✅ **Summary**

**Currently Using:** 5 hooks
- useState ✅
- useEffect ✅
- useRef ✅
- useNavigate ✅ (Router)
- useLocation ✅ (Router)

**Should Add:** 3 hooks
- useMemo ⭐ (Performance)
- useCallback ⭐ (Performance)
- useContext ⭐ (State Management)

**Nice to Have:** 3 hooks
- useReducer (Complex forms)
- useTransition (Search performance)
- useId (Accessibility)

**Total React Hooks:** 15
**Your Usage:** 5/15 (33%)
**Recommended:** 8/15 (53%)

You're using the essential hooks well! Adding `useMemo`, `useCallback`, and `useContext` will significantly improve your app's performance and code organization! 🚀
