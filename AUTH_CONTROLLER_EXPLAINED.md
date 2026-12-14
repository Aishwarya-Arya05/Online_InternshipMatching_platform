# authController.js - Line by Line Explanation

## 📚 **Complete File Breakdown**

This file handles **user authentication** (registration and login) for your internship platform.

---

## **Lines 1-2: Import Dependencies**

```javascript
const User = require('../models/User');
const jwt = require('jsonwebtoken');
```

### **Line 1: Import User Model**
```javascript
const User = require('../models/User');
```
- **What:** Imports the User model from the database schema
- **Why:** Needed to interact with the users collection in MongoDB
- **What it does:** Allows you to create, find, update, and delete users
- **Example operations:**
  - `User.create()` - Create new user
  - `User.findOne()` - Find user by email
  - `User.find()` - Get all users

### **Line 2: Import JWT Library**
```javascript
const jwt = require('jsonwebtoken');
```
- **What:** Imports JSON Web Token library
- **Why:** Used to create authentication tokens
- **What is JWT:** A secure way to verify user identity
- **How it works:** Creates encrypted tokens that prove user is logged in
- **Example:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

---

## **Lines 4-6: Generate Token Function**

```javascript
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};
```

### **Line 4: Function Declaration**
```javascript
const generateToken = (id) => {
```
- **What:** Creates a function named `generateToken`
- **Parameter:** `id` - The user's unique ID from MongoDB
- **Purpose:** Generate a JWT token for authenticated users
- **When called:** After successful registration or login

### **Line 5: Create JWT Token**
```javascript
return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
```

**Breaking it down:**

#### **`jwt.sign()`** - Creates the token
- **First argument:** `{ id }` - Payload (data to encode)
  - Contains user's ID
  - Will be encrypted in the token
  
#### **`process.env.JWT_SECRET`** - Secret key
- **What:** A secret string from your `.env` file
- **Why:** Used to encrypt/decrypt the token
- **Security:** Never share this! It's like a password
- **Example:** `"your_jwt_secret_key_here_change_this_in_production"`

#### **`{ expiresIn: '30d' }`** - Expiration time
- **What:** Token expires after 30 days
- **Why:** Security - old tokens become invalid
- **Options:** `'1h'` (1 hour), `'7d'` (7 days), `'30d'` (30 days)

**Complete flow:**
```javascript
// Input: user._id = "507f1f77bcf86cd799439011"
// Secret: "my_secret_key"
// Output: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxNjE4ODMxMDIyfQ.abc123..."
```

---

## **Lines 8-42: Register User Function**

```javascript
const registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;
    
    if (role && !['student', 'organization'].includes(role)) {
        return res.status(400).json({ message: 'Invalid role' });
    }
    
    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }
        
        const user = await User.create({
            name,
            email,
            password,
            role
        });
        
        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
```

### **Line 8: Function Declaration**
```javascript
const registerUser = async (req, res) => {
```
- **`async`:** Function uses asynchronous operations (database calls)
- **`req`:** Request object - contains data from frontend
- **`res`:** Response object - sends data back to frontend
- **Purpose:** Handle user registration

### **Line 9: Extract Data from Request**
```javascript
const { name, email, password, role } = req.body;
```
- **Destructuring:** Extracts fields from request body
- **`req.body`:** Data sent from frontend (axios.post)
- **Example:**
  ```javascript
  // Frontend sends:
  axios.post('/api/users/register', {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'student'
  });
  
  // Backend receives in req.body:
  {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'student'
  }
  ```

### **Lines 11-13: Validate Role**
```javascript
if (role && !['student', 'organization'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role' });
}
```

#### **Line 11: Check if role is valid**
```javascript
if (role && !['student', 'organization'].includes(role)) {
```
- **`role &&`:** If role is provided
- **`!['student', 'organization'].includes(role)`:** Role is NOT 'student' or 'organization'
- **Purpose:** Prevent invalid roles like 'admin', 'hacker', etc.

#### **Line 12: Send error response**
```javascript
return res.status(400).json({ message: 'Invalid role' });
```
- **`res.status(400)`:** HTTP status 400 = Bad Request
- **`.json({ message: 'Invalid role' })`:** Send error message
- **`return`:** Stop execution, don't continue

### **Line 15: Start Try-Catch Block**
```javascript
try {
```
- **Purpose:** Handle errors gracefully
- **If error occurs:** Jump to `catch` block
- **Why:** Database operations can fail

### **Line 16: Check if User Exists**
```javascript
const userExists = await User.findOne({ email });
```
- **`User.findOne({ email })`:** Search database for user with this email
- **`await`:** Wait for database response
- **Returns:** User object if found, `null` if not found
- **Example:**
  ```javascript
  // If email exists:
  userExists = {
      _id: '123',
      name: 'Existing User',
      email: 'john@example.com',
      ...
  }
  
  // If email doesn't exist:
  userExists = null
  ```

### **Lines 17-19: Prevent Duplicate Registration**
```javascript
if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
}
```
- **Check:** If user with this email already exists
- **Action:** Send error, stop registration
- **Why:** Each email should be unique
- **Status 400:** Bad Request (client error)

### **Lines 21-26: Create New User**
```javascript
const user = await User.create({
    name,
    email,
    password,
    role
});
```
- **`User.create()`:** Creates new user in database
- **`await`:** Wait for database to save user
- **What happens:**
  1. MongoDB generates unique `_id`
  2. Password gets hashed (encrypted) automatically
  3. User document saved to database
  4. Returns the created user object

**Important:** Password hashing happens in User model:
```javascript
// In User.js model:
userSchema.pre('save', async function (next) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});
```

### **Lines 28-35: Send Success Response**
```javascript
if (user) {
    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
    });
}
```

#### **Line 28: Check if user created successfully**
```javascript
if (user) {
```
- **Check:** If user object exists
- **Usually true:** Unless database error

#### **Line 29: Send response**
```javascript
res.status(201).json({
```
- **`status(201)`:** HTTP 201 = Created (success!)
- **`.json()`:** Send JSON response

#### **Lines 30-34: Response data**
```javascript
_id: user._id,           // "507f1f77bcf86cd799439011"
name: user.name,         // "John Doe"
email: user.email,       // "john@example.com"
role: user.role,         // "student"
token: generateToken(user._id),  // "eyJhbGciOiJIUzI1NiIs..."
```

**Why send this data:**
- **`_id`:** Unique identifier
- **`name, email, role`:** User info for frontend
- **`token`:** Authentication token (proves user is logged in)

**Frontend receives:**
```javascript
{
    _id: "507f1f77bcf86cd799439011",
    name: "John Doe",
    email: "john@example.com",
    role: "student",
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### **Lines 36-38: Handle Creation Failure**
```javascript
} else {
    res.status(400).json({ message: 'Invalid user data' });
}
```
- **Rare case:** If user creation fails
- **Status 400:** Bad Request
- **Message:** "Invalid user data"

### **Lines 39-41: Handle Errors**
```javascript
} catch (error) {
    res.status(500).json({ message: error.message });
}
```
- **`catch`:** Catches any errors from try block
- **Status 500:** Internal Server Error
- **`error.message`:** Specific error description
- **Examples:**
  - "Database connection failed"
  - "Validation error: Email is required"

---

## **Lines 44-64: Login User Function**

```javascript
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    
    try {
        const user = await User.findOne({ email });
        
        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
```

### **Line 44: Function Declaration**
```javascript
const loginUser = async (req, res) => {
```
- **Purpose:** Handle user login
- **`async`:** Uses database operations

### **Line 45: Extract Login Credentials**
```javascript
const { email, password } = req.body;
```
- **From frontend:**
  ```javascript
  axios.post('/api/users/login', {
      email: 'john@example.com',
      password: 'password123'
  });
  ```

### **Line 47: Start Try Block**
```javascript
try {
```

### **Line 48: Find User by Email**
```javascript
const user = await User.findOne({ email });
```
- **Search:** Find user with this email
- **Returns:** User object or `null`
- **Example:**
  ```javascript
  user = {
      _id: '123',
      name: 'John Doe',
      email: 'john@example.com',
      password: '$2b$10$hashed_password_here',
      role: 'student'
  }
  ```

### **Line 50: Verify User and Password**
```javascript
if (user && (await user.matchPassword(password))) {
```

**Breaking it down:**

#### **`user`** - Check if user exists
- **If email not found:** `user = null`, condition fails
- **If email found:** `user = {...}`, continue to password check

#### **`await user.matchPassword(password)`** - Verify password
- **What:** Custom method from User model
- **How it works:**
  ```javascript
  // In User.js model:
  userSchema.methods.matchPassword = async function (enteredPassword) {
      return await bcrypt.compare(enteredPassword, this.password);
  };
  ```
- **Process:**
  1. Takes entered password: `"password123"`
  2. Compares with hashed password: `"$2b$10$hashed..."`
  3. Returns `true` if match, `false` if not

**Complete logic:**
```javascript
// Scenario 1: Email not found
user = null
user && ... → false (stop here)

// Scenario 2: Email found, wrong password
user = {...}
user.matchPassword('wrong') → false
user && false → false

// Scenario 3: Email found, correct password
user = {...}
user.matchPassword('correct') → true
user && true → true ✅
```

### **Lines 51-57: Send Success Response**
```javascript
res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id),
});
```
- **Status:** 200 (default for `.json()`)
- **Data:** User info + authentication token
- **Frontend receives this and:**
  1. Saves to localStorage
  2. Redirects to dashboard
  3. Uses token for future requests

### **Lines 58-60: Handle Invalid Credentials**
```javascript
} else {
    res.status(401).json({ message: 'Invalid email or password' });
}
```
- **When:** Email not found OR password wrong
- **Status 401:** Unauthorized
- **Security:** Don't specify which is wrong (email or password)
- **Why:** Prevents hackers from knowing if email exists

### **Lines 61-63: Handle Errors**
```javascript
} catch (error) {
    res.status(500).json({ message: error.message });
}
```
- **Catches:** Database errors, unexpected issues
- **Status 500:** Server error

---

## **Lines 66-67: Export Functions**

```javascript
module.exports = { registerUser, loginUser };
```
- **Purpose:** Make functions available to other files
- **Used in:** `authRoutes.js`
- **Example:**
  ```javascript
  // In authRoutes.js:
  const { registerUser, loginUser } = require('../controllers/authController');
  
  router.post('/register', registerUser);
  router.post('/login', loginUser);
  ```

---

## 🔄 **Complete Flow Diagrams**

### **Registration Flow:**
```
1. Frontend: User fills registration form
   ↓
2. Frontend: axios.post('/api/users/register', { name, email, password, role })
   ↓
3. Backend: registerUser() receives request
   ↓
4. Validate: Check if role is valid
   ↓
5. Database: Check if email already exists
   ↓
6. If exists: Send error "User already exists"
   ↓
7. If not: Create new user in database
   ↓
8. Password: Automatically hashed by User model
   ↓
9. Generate: Create JWT token with user ID
   ↓
10. Response: Send user data + token to frontend
   ↓
11. Frontend: Save to localStorage, redirect to dashboard
```

### **Login Flow:**
```
1. Frontend: User enters email & password
   ↓
2. Frontend: axios.post('/api/users/login', { email, password })
   ↓
3. Backend: loginUser() receives request
   ↓
4. Database: Find user by email
   ↓
5. If not found: Send error "Invalid email or password"
   ↓
6. If found: Compare entered password with hashed password
   ↓
7. If wrong: Send error "Invalid email or password"
   ↓
8. If correct: Generate JWT token
   ↓
9. Response: Send user data + token
   ↓
10. Frontend: Save to localStorage, redirect to dashboard
```

---

## 🔐 **Security Features**

### **1. Password Hashing**
```javascript
// Plain password: "password123"
// Hashed: "$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"
```
- **Why:** Never store passwords in plain text
- **How:** bcrypt library (in User model)
- **Benefit:** Even if database is hacked, passwords are safe

### **2. JWT Tokens**
```javascript
token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```
- **Contains:** User ID (encrypted)
- **Expires:** After 30 days
- **Used for:** Authenticating future requests

### **3. Role Validation**
```javascript
if (role && !['student', 'organization'].includes(role))
```
- **Prevents:** Invalid roles
- **Allows:** Only 'student' or 'organization'

### **4. Duplicate Prevention**
```javascript
const userExists = await User.findOne({ email });
if (userExists) return res.status(400).json(...)
```
- **Ensures:** Each email is unique
- **Prevents:** Multiple accounts with same email

---

## 📊 **HTTP Status Codes Used**

| Code | Meaning | When Used |
|------|---------|-----------|
| **200** | OK | Successful login |
| **201** | Created | Successful registration |
| **400** | Bad Request | Invalid data, user exists, invalid role |
| **401** | Unauthorized | Wrong email/password |
| **500** | Server Error | Database error, unexpected error |

---

## 🎯 **Summary**

### **registerUser Function:**
1. Extract name, email, password, role from request
2. Validate role is 'student' or 'organization'
3. Check if email already exists
4. Create new user (password auto-hashed)
5. Generate JWT token
6. Send user data + token back

### **loginUser Function:**
1. Extract email, password from request
2. Find user by email
3. Verify password matches
4. Generate JWT token
5. Send user data + token back

### **generateToken Function:**
1. Takes user ID
2. Creates encrypted JWT token
3. Token expires in 30 days
4. Returns token string

**This file is the heart of your authentication system!** 🔐
