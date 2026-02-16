# Exam Solver Framework - Complete Guide

## 🎯 START HERE - Choose Your Path

### ⚡ Path 1: I Want Instant Answers (FASTEST!)
**Best for**: Getting answers quickly for any student email

1. Read: **AUTO_SOLVER_GUIDE.md**
2. Run: `python auto_solver.py "your-email@ds.study.iitm.ac.in" --instructions`
3. Result: Get personalized answers for ALL 20 questions in seconds!

### 🔬 Path 2: I Want to Test Thoroughly (TA Testing)
**Best for**: Quality assurance, testing exam design

1. Read: **QUICKSTART.md** (5 min)
2. Read: **README.md** (full documentation)
3. Run tests and generate reports

### 📚 Path 3: I Just Want to Understand (Learning)
**Best for**: Understanding solutions and concepts

1. Read: **SUMMARY.md**
2. Browse solution guides (solutions_*.md)
3. Study specific question types

---

## 📦 What's Included

### 🚀 NEW: Automated Answer Generator
**The star of the show!**

- **auto_solver.py** ⭐ - Input any email → Get all 20 personalized answers!
- **AUTO_SOLVER_GUIDE.md** - Complete usage guide with examples
- **example_answers.json** - Sample output showing what you get

**Quick start**:
```bash
python auto_solver.py "22f3001234@ds.study.iitm.ac.in"
# Generates: answers.json with all personalized answers
```

### 📚 Documentation Files
- **INDEX.md** - This file (your navigation guide)
- **SUMMARY.md** - Executive overview (start here for big picture)
- **QUICKSTART.md** - 5-minute setup guide
- **README.md** - Complete framework documentation

### 🛠️ Testing & Validation Scripts
- **exam_solver.py** - Original testing framework
- **test_report_generator.py** - Generate test reports

### 📖 Detailed Solution Guides
- **solutions_github_actions.md** - GitHub Actions, Caching, Dependabot
- **solutions_docker_deployment.md** - Docker Hub, HF Spaces, DevContainers, Gists
- **solutions_fastapi.md** - FastAPI, File Validation, OAuth2
- **solutions_deployment_platforms.md** - Vercel, Cloudflare, Ollama, localtunnel

---

## ⚡ Quick Commands Cheat Sheet

### Auto Solver (⭐ Most Useful!)
```bash
# Generate all answers for a user
python auto_solver.py "email@ds.study.iitm.ac.in"

# With detailed instructions for each question
python auto_solver.py "email@ds.study.iitm.ac.in" --instructions

# Custom output file
python auto_solver.py "email@ds.study.iitm.ac.in" --output my_answers.json
```

### Testing Framework
```bash
# Install dependencies
pip install requests pillow python-magic

# List all questions
python exam_solver.py --list

# Generate solution guides
python exam_solver.py --all

# Run test suite
python exam_solver.py --test

# Generate test report template
python test_report_generator.py --all
```

---

## 📋 All 20 Questions at a Glance

| # | Question ID | Title | Weight | Time |
|---|-------------|-------|--------|------|
| 1 | q-image-compression-dynamic | Compress an image | 0.5 | 15-20m |
| 2 | q-git-revert-env | Git Security Fix | 1.5 | 40-60m |
| 3 | q-git-time-travel | Git History Investigation | 1.0 | 25-35m |
| 4 | q-github-pages | Host Portfolio | 0.5 | 15-20m |
| 5 | q-github-pages-json-api | JSON API on Pages | 1.0 | 25-35m |
| 6 | q-github-action | Create GitHub Action | 1.0 | 25-35m |
| 7 | q-github-action-cache | GitHub Action Caching | 1.0 | 25-35m |
| 8 | q-dependabot-config | Configure Dependabot | 1.0 | 25-35m |
| 9 | q-docker-hub-image | Push to Docker Hub | 1.0 | 25-35m |
| 10 | q-huggingface-docker | Deploy on HF Spaces | 1.5 | 40-60m |
| 11 | q-github-codespaces-devcontainer | Configure DevContainer | 0.5 | 15-20m |
| 12 | q-github-gist | Create GitHub Gist | 1.0 | 25-35m |
| 13 | q-fastapi | Create FastAPI App | 1.0 | 25-35m |
| 14 | q-vercel-latency | Deploy to Vercel | 1.0 | 25-35m |
| 15 | q-cloudflare-workers | Create CF Worker | 1.0 | 25-35m |
| 16 | q-cloudflared-tunnel | Setup CF Tunnel | 1.0 | 25-35m |
| 17 | q-localtunnel | Use localtunnel | 1.0 | 25-35m |
| 18 | q-fastapi-file-validation | FastAPI File Validation | 1.0 | 25-35m |
| 19 | q-google-auth-fastapi | Google OAuth in FastAPI | 1.5 | 40-60m |
| 20 | q-ollama | Setup Ollama | 1.0 | 25-35m |

**Total**: 20.0 points, ~6-10 hours

---

## 💡 Common Use Cases

### Use Case 1: Generate Answers for Any Student
```bash
# Student asks: "What should I do for my email?"
python auto_solver.py "student@ds.study.iitm.ac.in" --instructions

# Check generated files
cat answers.json
ls instructions/
```

### Use Case 2: Test if Exam is Solvable
```bash
# Test with multiple emails
python auto_solver.py "test1@iitm.ac.in"
python auto_solver.py "test2@iitm.ac.in"

# Verify personalization works
diff <(cat answers1.json) <(cat answers2.json)
```

### Use Case 3: Debug Specific Question
```bash
# Generate answers with instructions
python auto_solver.py "email@iitm.ac.in" --instructions

# Read specific question guide
cat instructions/q-git-revert-env.md

# Follow the instructions
```

### Use Case 4: Quality Assurance
```bash
# Generate test report
python test_report_generator.py --all

# Fill in test_report.md as you test each question
# Document issues in ISSUES.md
```

---

## 🔍 Finding Information Fast

| Looking for... | Check this file |
|----------------|-----------------|
| How to get answers for a student | AUTO_SOLVER_GUIDE.md |
| Quick 5-minute setup | QUICKSTART.md |
| Complete documentation | README.md |
| Overview of framework | SUMMARY.md |
| GitHub Actions solutions | solutions_github_actions.md |
| Docker/deployment solutions | solutions_docker_deployment.md |
| FastAPI solutions | solutions_fastapi.md |
| Platform deployments | solutions_deployment_platforms.md |
| Example output | example_answers.json |

---

## 🎓 Solution Coverage by Category

### CI/CD & GitHub (3.5 points)
- q-github-action → solutions_github_actions.md
- q-github-action-cache → solutions_github_actions.md
- q-dependabot-config → solutions_github_actions.md
- q-github-pages → auto_solver.py
- q-github-pages-json-api → auto_solver.py
- q-github-gist → solutions_docker_deployment.md

### Git (2.5 points)
- q-git-revert-env → auto_solver.py
- q-git-time-travel → auto_solver.py

### Docker & Containers (1.5 points)
- q-docker-hub-image → solutions_docker_deployment.md
- q-huggingface-docker → solutions_docker_deployment.md
- q-github-codespaces-devcontainer → solutions_docker_deployment.md

### Backend & APIs (4.5 points)
- q-fastapi → solutions_fastapi.md
- q-fastapi-file-validation → solutions_fastapi.md
- q-google-auth-fastapi → solutions_fastapi.md

### Deployment Platforms (4.0 points)
- q-vercel-latency → solutions_deployment_platforms.md
- q-cloudflare-workers → solutions_deployment_platforms.md
- q-cloudflared-tunnel → solutions_deployment_platforms.md
- q-localtunnel → solutions_deployment_platforms.md

### AI/ML (1.0 point)
- q-ollama → solutions_deployment_platforms.md

### Image Processing (0.5 points)
- q-image-compression-dynamic → auto_solver.py

---

## 📊 Understanding Personalization

The exam uses **email-based seeding** to personalize questions. Here's what changes per student:

| Question | What's Personalized |
|----------|---------------------|
| q-image-compression-dynamic | Rectangle positions on canvas |
| q-git-revert-env | Repository name hash |
| q-github-pages | Username from email |
| q-github-pages-json-api | Data hash in API |
| q-github-action-cache | Cache key suffix |
| q-docker-hub-image | Docker username |
| q-huggingface-docker | Space name |

**This means**: Each student gets slightly different parameters, but the solution method is the same!

---

## 🆘 Getting Help

### Quick Questions
1. Check AUTO_SOLVER_GUIDE.md
2. Check QUICKSTART.md
3. Look in relevant solutions_*.md file

### Stuck on Implementation
1. Run auto_solver.py for your email
2. Read the generated instructions
3. Follow step-by-step

### Need to Debug
1. Read error messages carefully
2. Check solution guides
3. Use AI (Claude/ChatGPT) for help

### For TAs: Testing Issues
1. Generate test report: `python test_report_generator.py --all`
2. Document in ISSUES.md
3. Update solutions as needed

---

## ⚠️ Important Notes

### For Students/TAs
- ✅ AI use is **encouraged** in this exam
- ✅ Collaboration is **allowed**
- ✅ All resources are **fair game**
- ✅ Focus is on **practical skills**

### For Quality Assurance
- ✅ Test with multiple email addresses
- ✅ Verify personalization works
- ✅ Check time estimates
- ✅ Ensure all platforms are accessible

---

## 🚀 Ready to Start?

### For Quick Answers
```bash
python auto_solver.py "your-email@ds.study.iitm.ac.in" --instructions
```

### For Testing
```bash
python exam_solver.py --test
python test_report_generator.py --all
```

### For Learning
```bash
# Read documentation in order:
cat SUMMARY.md
cat QUICKSTART.md
cat README.md
```

---

**Questions?** Everything you need is in these files. Happy solving! 🎉
