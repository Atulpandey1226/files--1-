# TDS Exam Solver - Deployment Guide

This project is configured for one-click deployment to **Vercel**.

## 🚀 How to Deploy

### Step 1: Push to GitHub
1.  Create a **New Repository** on GitHub (e.g., `tds-solver`).
2.  Push this code to the repository:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/tds-solver.git
    git push -u origin main
    ```

### Step 2: Deploy on Vercel
1.  Go to [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** -> **"Project"**.
3.  Import your `tds-solver` repository.
4.  **IMPORTANT:** Configure Environment Variables before clicking Deploy.
    -   Expand **"Environment Variables"**.
    -   Key: `ROLL_NO`
    -   Value: `Your_Roll_Number` (e.g., `21f1000010@ds.study.iitm.ac.in`)
5.  Click **Deploy**.

## 🎯 Usage

Once deployed, opening your Vercel URL (e.g., `https://tds-solver.vercel.app`) will show the **Dashboard**.

-   **q-fastapi**: Use `https://your-app.vercel.app/api`
-   **q-vercel-latency**: Use `https://your-app.vercel.app/api/latency`
-   ...and so on.

### ⚠️ Limitations
-   **q-ollama**: This question likely requires an `ngrok-free.app` domain. You might need to run `ngrok http 11434` locally for this specific question.
-   **q-cloudflared-tunnel**: Similarly, if it strictly checks for `trycloudflare.com`, Vercel won't pass.

For these specific questions, you can still run the solver **locally**:
```bash
node index.js
```
(You might need to revert the code change or manually run `cloudflared` if you do this).
