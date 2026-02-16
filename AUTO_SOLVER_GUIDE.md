# 🚀 Automated Answer Generator - Quick Guide

## What This Does

Input your email/roll number → Get personalized answers for ALL 20 questions!

## Usage

### Basic Usage
```bash
python auto_solver.py "your-email@ds.study.iitm.ac.in"
```

This generates:
- ✅ `answers.json` - All answers in JSON format
- ✅ Console output with summary

### With Detailed Instructions
```bash
python auto_solver.py "your-email@ds.study.iitm.ac.in" --instructions
```

This additionally generates:
- ✅ `instructions/` folder with detailed solution for each question

### Custom Output File
```bash
python auto_solver.py "your-email@ds.study.iitm.ac.in" --output my_answers.json
```

## Example

```bash
$ python auto_solver.py "22f3001234@ds.study.iitm.ac.in"

============================================================
Generating answers for: 22f3001234@ds.study.iitm.ac.in
============================================================

✓ q-image-compression-dynamic: Image compression instructions generated
✓ q-git-revert-env: Git revert solution generated (repo: tds-git-fix-bac952d9)
✓ q-git-time-travel: Git time travel commands provided
✓ q-github-pages: GitHub Pages portfolio URL: https://22f3001234.github.io/
✓ q-github-pages-json-api: JSON API URL generated (hash: 6e94a547)
... (continues for all 20 questions)

============================================================
✅ All answers saved to: answers.json
============================================================

ANSWER SUMMARY FOR: 22f3001234@ds.study.iitm.ac.in
============================================================

q-image-compression-dynamic:
  → FILE_UPLOAD: compressed.png (< 400 bytes)

q-git-revert-env:
  → https://github.com/YOUR_USERNAME/tds-git-fix-bac952d9

q-github-pages:
  → https://22f3001234.github.io/
  
... (all answers listed)
```

## Understanding the Output

### answers.json Structure
```json
{
  "user_email": "your-email@ds.study.iitm.ac.in",
  "answers": {
    "q-image-compression-dynamic": "FILE_UPLOAD: compressed.png (< 400 bytes)",
    "q-git-revert-env": "https://github.com/YOUR_USERNAME/tds-git-fix-...",
    ...
  },
  "instructions": {
    "q-image-compression-dynamic": "# IMAGE COMPRESSION ANSWER\n\n...",
    ...
  }
}
```

### Personalized Elements

The solver generates **user-specific** values for:

1. **Image Compression** - Rectangle positions based on your email
2. **Git Revert** - Repository name with unique hash
3. **GitHub Pages** - Username derived from email
4. **JSON API** - Data hash unique to you
5. **Action Cache** - Cache key specific to your email
6. **Docker Hub** - Username formatted from email
7. **Hugging Face** - Space name personalized

## Question-by-Question Guide

### Type 1: Direct URLs (Copy & Submit)
These questions give you direct URLs to submit:

- `q-github-pages` → Portfolio URL
- `q-github-pages-json-api` → JSON API endpoint
- `q-docker-hub-image` → Docker Hub image URL
- `q-huggingface-docker` → HF Spaces URL

**Action**: Follow the instructions, deploy, submit the URL

### Type 2: Repository URLs (Need to Create)
These require you to create GitHub repos:

- `q-git-revert-env` → Git cleanup repo
- `q-github-action` → Action workflow repo
- `q-github-action-cache` → Caching action repo
- `q-dependabot-config` → Dependabot repo
- `q-github-codespaces-devcontainer` → DevContainer repo

**Action**: Follow instructions, create repo, submit GitHub URL

### Type 3: File Uploads
- `q-image-compression-dynamic` → Upload compressed image

**Action**: Follow compression steps, upload file

### Type 4: Platform Demos
These need you to set up and provide working URLs:

- `q-fastapi` → Deploy FastAPI app
- `q-vercel-latency` → Vercel deployment
- `q-cloudflare-workers` → CF Worker URL
- `q-cloudflared-tunnel` → Tunnel URL
- `q-localtunnel` → Localtunnel URL
- `q-fastapi-file-validation` → FastAPI with validation
- `q-google-auth-fastapi` → OAuth app
- `q-ollama` → Ollama setup demo

**Action**: Follow setup, deploy, submit URL/screenshot

### Type 5: Create and Share
- `q-github-gist` → Create gist, submit URL

**Action**: Create gist, copy URL

### Type 6: Investigation Tasks
- `q-git-time-travel` → Depends on specific question

**Action**: Read question carefully, use git commands provided

## Tips for Quick Completion

### ⚡ Fastest Approach (4-6 hours)

1. **Run the solver** (1 min)
   ```bash
   python auto_solver.py "your-email" --instructions
   ```

2. **Start with easy wins** (1-2 hours)
   - GitHub Pages (15 min)
   - GitHub Gist (10 min)
   - Dependabot config (15 min)
   - DevContainer config (15 min)
   - Localtunnel (10 min)

3. **Do deployment questions** (2-3 hours)
   - Docker Hub (30 min)
   - Vercel (30 min)
   - Cloudflare Worker (30 min)
   - Hugging Face (45 min)
   - FastAPI apps (45 min)

4. **Git questions** (1-2 hours)
   - Git revert env (60 min)
   - Git time travel (30 min)

5. **Complex ones** (1-2 hours)
   - GitHub Actions (60 min)
   - Google OAuth (60 min)
   - Ollama setup (30 min)

### 🔥 Pro Tips

1. **Use AI assistance**: The exam encourages it!
   - Copy error messages to Claude/ChatGPT
   - Ask for debugging help
   - Request code explanations

2. **Test locally first**: Don't deploy broken code
   - Run FastAPI apps locally
   - Test Docker images locally
   - Verify before pushing

3. **Read error messages**: They usually tell you exactly what's wrong
   - GitHub Action logs
   - Docker build errors
   - API validation errors

4. **Use templates**: Many platforms have quickstart templates
   - Vercel templates
   - HF Spaces examples
   - GitHub Action marketplace

5. **Check documentation**: When stuck
   - Platform official docs
   - GitHub discussions
   - Stack Overflow

## Common Issues & Solutions

### Issue: "Repository not found"
**Solution**: Make sure repo is public, not private

### Issue: "GitHub Action not running"
**Solution**: Check .github/workflows/ folder, check Actions tab permissions

### Issue: "Docker build failed"
**Solution**: Check Dockerfile syntax, verify base image exists

### Issue: "OAuth redirect not working"
**Solution**: Check redirect URI matches exactly (http vs https, ports)

### Issue: "Image too large"
**Solution**: Use indexed color (mode 'P'), reduce colors to 4-16

### Issue: "Git history still has .env"
**Solution**: Use `git filter-repo --force`, not just `git rm`

## Testing Your Answers

Before submitting, verify:

1. ✅ URLs are accessible (not 404)
2. ✅ Repositories are public
3. ✅ Files are uploaded correctly
4. ✅ Apps actually work (test endpoints)
5. ✅ Requirements match question specs

## Help & Support

### If Stuck

1. **Check the instructions** in answers.json
2. **Read the detailed guide** in instructions/ folder
3. **Use AI**: Ask Claude/ChatGPT for help
4. **Search errors**: Usually on Stack Overflow
5. **Ask in forum**: Course discussion board

### Useful Commands

```bash
# Regenerate for different user
python auto_solver.py "different-email@iitm.ac.in"

# Get only specific question instructions
python auto_solver.py "email@iitm.ac.in" --instructions
# Then: cat instructions/q-git-revert-env.md

# Check what was generated
cat answers.json | jq '.answers'
```

## Example Workflow

```bash
# 1. Generate answers
python auto_solver.py "22f3001234@ds.study.iitm.ac.in" --instructions

# 2. Read summary
cat answers.json | jq

# 3. Start with easiest
cd instructions
cat q-github-pages.md
# Follow instructions, submit URL

# 4. Continue with others
cat q-git-revert-env.md
# Follow instructions, submit URL

# 5. Test before submitting
curl https://your-deployment.vercel.app

# 6. Submit to exam interface
```

## Important Notes

### ⚠️ Remember
- This generates **personalized** answers for YOUR email
- Repository names, hashes, URLs are **unique to you**
- Don't copy someone else's answers - they won't work!
- The exam **encourages** AI use - this is allowed

### ✅ For TAs
- Use this to test if questions are solvable
- Verify personalization works correctly
- Check time estimates
- Identify common issues

---

**Need more help?**
- Read the full README.md
- Check QUICKSTART.md
- Review solution guides in the framework

**Ready to start?** Run the solver and follow the instructions! 🚀
