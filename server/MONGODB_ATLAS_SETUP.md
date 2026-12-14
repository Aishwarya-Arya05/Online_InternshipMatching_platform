# MongoDB Atlas Setup Guide

## Step 1: Get Connection String from Atlas

1. Click on **"Drivers"** option
2. Select **Node.js** as your driver
3. Copy the connection string shown

## Step 2: Format Your Connection String

Your connection string will look like this:
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

You need to:
1. Replace `<username>` with your MongoDB Atlas username
2. Replace `<password>` with your MongoDB Atlas password
3. Add your database name after `.mongodb.net/`

### Example:
**Before:**
```
mongodb+srv://myuser:<password>@cluster0.abc123.mongodb.net/?retryWrites=true&w=majority
```

**After (with database name):**
```
mongodb+srv://myuser:MySecurePassword123@cluster0.abc123.mongodb.net/internship_platform?retryWrites=true&w=majority
```

## Step 3: Update Your .env File

Open your `.env` file and update the `MONGO_URI`:

```env
MONGO_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/internship_platform?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
```

## Step 4: Whitelist Your IP Address

⚠️ **Important:** MongoDB Atlas requires you to whitelist your IP address.

1. In MongoDB Atlas, go to **Network Access** (left sidebar)
2. Click **"Add IP Address"**
3. Either:
   - Click **"Add Current IP Address"** (recommended for development)
   - Or click **"Allow Access from Anywhere"** (0.0.0.0/0) - less secure but easier for testing

## Step 5: Restart Your Server

After updating the `.env` file:
1. Stop your server (Ctrl+C in the terminal)
2. Run `npm run dev` again
3. You should see: ✅ MongoDB Connected Successfully!

## Troubleshooting

### Error: "Authentication failed"
- Double-check your username and password
- Make sure there are no special characters that need URL encoding in your password

### Error: "Could not connect to any servers"
- Check if your IP address is whitelisted in Network Access
- Verify your internet connection

### Error: "MongooseServerSelectionError"
- Your IP might not be whitelisted
- Check if the cluster is running (it should be)

## Testing the Connection

Run this command to test:
```bash
node testConnection.js
```

You should see:
```
✅ MongoDB Connected Successfully: cluster0.xxxxx.mongodb.net
Database Name: internship_platform
```
