# Vercel Deployment Guide

Deploying your Next.js application to Vercel is simple. Follow these steps.

## 1. Prepare your Project
1.  **Push to GitHub**: Ensure your project is pushed to a GitHub repository.
    *   `git init`
    *   `git add .`
    *   `git commit -m "Ready for deploy"`
    *   `git branch -M main`
    *   `git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git`
    *   `git push -u origin main`

## 2. Deploy on Vercel
1.  Go to [Vercel.com](https://vercel.com) and Sign Up/Log In.
2.  Click **Add New...** > **Project**.
3.  Select your GitHub repository (`room-decoration`).
4.  **Configure Project**:
    *   **Framework Preset**: Next.js (should be auto-detected).
    *   **Root Directory**: `./` (default).
5.  **Environment Variables** (IMPORTANT):
    Expand the "Environment Variables" section and add the values from your `.env.local` file:
    *   `MONGODB_URI`: Your MongoDB connection string.
    *   `JWT_SECRET`: Your random secret key.
    *   `CLOUDINARY_CLOUD_NAME`: Your cloud name.
    *   `CLOUDINARY_API_KEY`: Your API key.
    *   `CLOUDINARY_API_SECRET`: Your API secret.
    *   `NEXT_PUBLIC_BASE_URL`: `https://your-project-name.vercel.app` (You can update this after deployment if you don't know the URL yet).
6.  Click **Deploy**.

## 3. Post-Deployment
1.  Wait for the build to finish.
2.  Once deployed, visit your new URL!
3.  **Seed Data**: Since this is a new environment, your database might be empty (unless you used the same MongoDB cluster). You can visit `/api/setup/seed` on your production URL to populate it.
