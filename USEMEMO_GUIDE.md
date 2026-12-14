# useMemo Hook - Complete Guide & Usage

## 🧠 **What is useMemo?**

`useMemo` is a React hook that **memoizes (caches) expensive calculations** so they don't re-run on every render.

### **Simple Analogy:**
Think of it like a **calculator with memory**:
- ❌ Without useMemo: Recalculate 2+2 every time, even though answer is always 4
- ✅ With useMemo: Calculate once, remember the result, reuse it

---

## 🎯 **When to Use useMemo**

### **✅ USE useMemo when:**
1. **Expensive calculations** (filtering, sorting large arrays)
2. **Complex computations** that slow down rendering
3. **Derived state** from props/state
4. **Preventing unnecessary re-renders** of child components

### **❌ DON'T use useMemo when:**
1. Simple calculations (adding two numbers)
2. The calculation is already fast
3. Premature optimization (measure first!)
4. Every single variable (overkill)

---

## 📝 **Basic Syntax**

```javascript
import { useMemo } from 'react';

const memoizedValue = useMemo(() => {
    // Expensive calculation
    return expensiveCalculation(a, b);
}, [a, b]); // Dependencies - recalculate only when these change
```

**How it works:**
1. First render: Runs the calculation, stores result
2. Next renders: Returns stored result (if dependencies haven't changed)
3. Dependencies change: Recalculates and stores new result

---

## 🔍 **Where You Should Use useMemo in Your Application**

### **❌ CURRENT CODE (Without useMemo)**

#### **1. StudentDashboard.jsx - Profile Completion Calculation**

```javascript
// Lines 357-363
const calculateProfileCompletion = () => {
    const fields = Object.values(profile);
    const filledFields = fields.filter(field => field && field.toString().trim() !== '').length;
    return Math.round((filledFields / fields.length) * 100);
};
const profileCompletion = calculateProfileCompletion();
```

**Problem:** This recalculates on **every render**, even if `profile` hasn't changed!

#### **✅ IMPROVED CODE (With useMemo)**

```javascript
import { useMemo } from 'react';

const profileCompletion = useMemo(() => {
    const fields = Object.values(profile);
    const filledFields = fields.filter(field => field && field.toString().trim() !== '').length;
    return Math.round((filledFields / fields.length) * 100);
}, [profile]); // Only recalculate when profile changes
```

**Benefit:** Calculation only runs when `profile` actually changes!

---

#### **2. StudentDashboard.jsx - Filtered Opportunities**

```javascript
// Current code (lines 568-576)
opportunities
    .filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesType = filterType === 'all' || job.type === filterType;
        const matchesCategory = filterCategory === 'all' || job.category === filterCategory;
        return matchesSearch && matchesType && matchesCategory;
    })
    .sort((a, b) => {
        if (sortBy === 'company') {
            return a.company.localeCompare(b.company);
        } else if (sortBy === 'recent') {
            return new Date(b.createdAt) - new Date(a.createdAt);
        }
        return 0;
    })
    .map((job, idx) => (
        // ... render job
    ))
```

**Problem:** Filters and sorts **entire array on every render**!

#### **✅ IMPROVED CODE (With useMemo)**

```javascript
const filteredAndSortedOpportunities = useMemo(() => {
    return opportunities
        .filter(job => {
            const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesType = filterType === 'all' || job.type === filterType;
            const matchesCategory = filterCategory === 'all' || job.category === filterCategory;
            return matchesSearch && matchesType && matchesCategory;
        })
        .sort((a, b) => {
            if (sortBy === 'company') {
                return a.company.localeCompare(b.company);
            } else if (sortBy === 'recent') {
                return new Date(b.createdAt) - new Date(a.createdAt);
            }
            return 0;
        });
}, [opportunities, searchTerm, filterType, filterCategory, sortBy]);

// Then in JSX:
{filteredAndSortedOpportunities.map((job, idx) => (
    // ... render job
))}
```

**Benefit:** Only re-filters/sorts when dependencies change!

---

#### **3. OrgDashboard.jsx - Stats Calculation**

```javascript
// Current code (lines 510-515)
const stats = [
    { label: 'Active Listings', value: listings.filter(l => l.status === 'Active').length.toString(), icon: Briefcase, color: 'text-blue-400' },
    { label: 'Total Applicants', value: applicants.length.toString(), icon: Users, color: 'text-green-400' },
    { label: 'Pending Review', value: applicants.filter(a => a.status === 'Pending' || a.status === 'Reviewing').length.toString(), icon: Clock, color: 'text-purple-400' },
    { label: 'Accepted', value: applicants.filter(a => a.status === 'Accepted' || a.status === 'Hired').length.toString(), icon: CheckCircle, color: 'text-pink-400' },
];
```

**Problem:** Recalculates stats on every render!

#### **✅ IMPROVED CODE (With useMemo)**

```javascript
const stats = useMemo(() => [
    { 
        label: 'Active Listings', 
        value: listings.filter(l => l.status === 'Active').length.toString(), 
        icon: Briefcase, 
        color: 'text-blue-400' 
    },
    { 
        label: 'Total Applicants', 
        value: applicants.length.toString(), 
        icon: Users, 
        color: 'text-green-400' 
    },
    { 
        label: 'Pending Review', 
        value: applicants.filter(a => a.status === 'Pending' || a.status === 'Reviewing').length.toString(), 
        icon: Clock, 
        color: 'text-purple-400' 
    },
    { 
        label: 'Accepted', 
        value: applicants.filter(a => a.status === 'Accepted' || a.status === 'Hired').length.toString(), 
        icon: CheckCircle, 
        color: 'text-pink-400' 
    },
], [listings, applicants]);
```

**Benefit:** Stats only recalculate when listings or applicants change!

---

## 📊 **Performance Comparison**

### **Without useMemo:**
```
Render 1: Calculate (100ms)
Render 2: Calculate (100ms) ← Wasted!
Render 3: Calculate (100ms) ← Wasted!
Render 4: Calculate (100ms) ← Wasted!
Total: 400ms
```

### **With useMemo:**
```
Render 1: Calculate (100ms) → Store result
Render 2: Return stored result (0ms) ✅
Render 3: Return stored result (0ms) ✅
Render 4: Return stored result (0ms) ✅
Total: 100ms (4x faster!)
```

---

## 🎨 **Real-World Example**

### **Before useMemo:**

```javascript
import React, { useState } from 'react';

const ExpensiveComponent = ({ items }) => {
    const [count, setCount] = useState(0);

    // ❌ This runs on EVERY render (even when just count changes!)
    const expensiveCalculation = () => {
        console.log('Calculating...');
        return items.reduce((sum, item) => sum + item.price, 0);
    };
    const total = expensiveCalculation();

    return (
        <div>
            <p>Total: ${total}</p>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
};
```

**Problem:** Clicking "Increment" recalculates total, even though `items` didn't change!

### **After useMemo:**

```javascript
import React, { useState, useMemo } from 'react';

const ExpensiveComponent = ({ items }) => {
    const [count, setCount] = useState(0);

    // ✅ Only recalculates when items changes
    const total = useMemo(() => {
        console.log('Calculating...');
        return items.reduce((sum, item) => sum + item.price, 0);
    }, [items]);

    return (
        <div>
            <p>Total: ${total}</p>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
};
```

**Result:** Clicking "Increment" doesn't recalculate total! ✅

---

## 🆚 **useMemo vs useCallback vs useEffect**

| Hook | Purpose | Returns | Example |
|------|---------|---------|---------|
| **useMemo** | Memoize **values** | Computed value | `useMemo(() => a + b, [a, b])` |
| **useCallback** | Memoize **functions** | Function reference | `useCallback(() => doSomething(), [])` |
| **useEffect** | Side effects | Nothing | `useEffect(() => fetchData(), [])` |

### **Quick Guide:**

```javascript
// useMemo - Cache a VALUE
const expensiveValue = useMemo(() => {
    return calculateSomething(a, b);
}, [a, b]);

// useCallback - Cache a FUNCTION
const expensiveFunction = useCallback(() => {
    doSomething(a, b);
}, [a, b]);

// useEffect - Run SIDE EFFECTS
useEffect(() => {
    fetchData();
}, []);
```

---

## 🚀 **Recommended Changes for Your Application**

### **File: StudentDashboard.jsx**

```javascript
import React, { useState, useEffect, useMemo } from 'react';

const StudentDashboard = () => {
    // ... existing state

    // 1. Memoize profile completion
    const profileCompletion = useMemo(() => {
        const fields = Object.values(profile);
        const filledFields = fields.filter(field => field && field.toString().trim() !== '').length;
        return Math.round((filledFields / fields.length) * 100);
    }, [profile]);

    // 2. Memoize filtered opportunities
    const filteredOpportunities = useMemo(() => {
        return opportunities.filter(job => {
            const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesType = filterType === 'all' || job.type === filterType;
            const matchesCategory = filterCategory === 'all' || job.category === filterCategory;
            return matchesSearch && matchesType && matchesCategory;
        }).sort((a, b) => {
            if (sortBy === 'company') {
                return a.company.localeCompare(b.company);
            } else if (sortBy === 'recent') {
                return new Date(b.createdAt) - new Date(a.createdAt);
            }
            return 0;
        });
    }, [opportunities, searchTerm, filterType, filterCategory, sortBy]);

    return (
        <div>
            {/* Use memoized values */}
            <div>Profile: {profileCompletion}%</div>
            {filteredOpportunities.map(job => (
                <JobCard key={job._id} job={job} />
            ))}
        </div>
    );
};
```

### **File: OrgDashboard.jsx**

```javascript
import React, { useState, useMemo } from 'react';

const OrgDashboard = () => {
    // ... existing state

    // Memoize stats
    const stats = useMemo(() => [
        { 
            label: 'Active Listings', 
            value: listings.filter(l => l.status === 'Active').length.toString(), 
            icon: Briefcase, 
            color: 'text-blue-400' 
        },
        { 
            label: 'Total Applicants', 
            value: applicants.length.toString(), 
            icon: Users, 
            color: 'text-green-400' 
        },
        { 
            label: 'Pending Review', 
            value: applicants.filter(a => a.status === 'Pending' || a.status === 'Reviewing').length.toString(), 
            icon: Clock, 
            color: 'text-purple-400' 
        },
        { 
            label: 'Accepted', 
            value: applicants.filter(a => a.status === 'Accepted' || a.status === 'Hired').length.toString(), 
            icon: CheckCircle, 
            color: 'text-pink-400' 
        },
    ], [listings, applicants]);

    return (
        <div>
            {stats.map((stat, idx) => (
                <StatCard key={idx} {...stat} />
            ))}
        </div>
    );
};
```

---

## ⚠️ **Common Mistakes**

### **1. Missing Dependencies**
```javascript
// ❌ BAD - Missing 'b' in dependencies
const result = useMemo(() => a + b, [a]);

// ✅ GOOD - All dependencies included
const result = useMemo(() => a + b, [a, b]);
```

### **2. Overusing useMemo**
```javascript
// ❌ BAD - Overkill for simple calculation
const sum = useMemo(() => 2 + 2, []);

// ✅ GOOD - Just use regular variable
const sum = 2 + 2;
```

### **3. Empty Dependency Array When Not Needed**
```javascript
// ❌ BAD - Will never update!
const filtered = useMemo(() => items.filter(i => i.active), []);

// ✅ GOOD - Updates when items changes
const filtered = useMemo(() => items.filter(i => i.active), [items]);
```

---

## 📚 **Summary**

| Aspect | Details |
|--------|---------|
| **Purpose** | Cache expensive calculations |
| **When to use** | Filtering, sorting, complex math |
| **When NOT to use** | Simple calculations, premature optimization |
| **Syntax** | `useMemo(() => calculation, [deps])` |
| **Your app** | Should use in 3 places (StudentDashboard, OrgDashboard) |
| **Performance gain** | Can be 2-10x faster for expensive operations |

---

## 🎯 **Action Items for Your Application**

1. ✅ Add `useMemo` to profile completion calculation
2. ✅ Add `useMemo` to opportunity filtering/sorting
3. ✅ Add `useMemo` to stats calculation in OrgDashboard
4. ⚠️ Don't overuse - only for expensive operations
5. 📊 Measure performance before/after to confirm improvement

**Remember:** Premature optimization is the root of all evil. Use `useMemo` when you have a **proven performance problem**, not "just in case"! 🚀
