# Project Setup Guide

Follow these steps to configure the database and image upload services for "The Room Decoration" platform.

## 1. MongoDB Setup (Database)

We use **MongoDB Atlas** for the database. It has a generous free tier.

1.  **Create an Account**: Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and sign up.
2.  **Create a Cluster**:
    *   Choose the **Shared (FREE)** option.
    *   Select a provider (AWS) and region (e.g., Frankfurt or Paris if you are in Algeria, or whatever is closest).
    *   Click **Create Cluster**.
3.  **Create a Database User**:
    *   Go to **Database Access** in the sidebar.
    *   Click **Add New Database User**.
    *   Authentication Method: **Password**.
    *   Enter a username (e.g., `admin`) and a strong password. **Write this password down**.
    *   Click **Add User**.
4.  **Allow Network Access**:
    *   Go to **Network Access** in the sidebar.
    *   Click **Add IP Address**.
    *   Select **Allow Access from Anywhere** (`0.0.0.0/0`) (This is easiest for development).
    *   Click **Confirm**.
5.  **Get Connection String**:
    *   Go to **Database** (Cluster view).
    *   Click **Connect**.
    *   Select **Drivers**.
    *   Copy the string that looks like: `mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
    *   **Keep this string safe.** You will need to replace `<password>` with the password you created in step 3.

## 2. Cloudinary Setup (Image Uploads)

We use **Cloudinary** to store product images.

1.  **Create an Account**: Go to [Cloudinary](https://cloudinary.com/users/register/free) and sign up for a free account.
2.  **Get Credentials**:
    *   Go to your **Dashboard**.
    *   You will see **Product Environment Credentials**:
        *   `Cloud Name`
        *   `API Key`
        *   `API Secret`
    *   Keep these open.

## 3. Configure Environment Variables

1.  In your project folder (`C:\Users\zaki0\Desktop\room decoration`), look for a file named `.env.local` (or create it if it doesn't exist).
2.  Open it and fill in the values:

```env
# Database
MONGODB_URI=mongodb+srv://admin:YOUR_PASSWORD_HERE@cluster0.xxxxx.mongodb.net/room-decoration?retryWrites=true&w=majority

# Security (Make up a long random string)
JWT_SECRET=complex_secret_key_here_123

# Cloudinary (From Step 2)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Base URL (for email links etc)
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## 4. Run the Application

1.  Open your terminal in the project folder.
2.  Run: `npm run dev`
3.  Go to `http://localhost:3000/admin/login`.
4.  Since the database is empty, the first login will try to use:
    *   Email: `admin@example.com`
    *   Password: `admin123`
5.  Once logged in, you can start adding Categories and Products!

---
**Done!** Your backend is now fully configured.
