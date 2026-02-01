# 🚀 Terminal Portfolio - Quick Start Guide

## What This Is

A **terminal-style portfolio website** that looks like a real command-line interface! Users type commands to navigate your site - just like Jeremy Aguilon's original design.

## 🎯 How to Deploy (Choose One Method)

### METHOD 1: Replace Your Existing Repo ⭐ RECOMMENDED

Since you already have `hirolemo.github.io`:

```bash
# 1. Backup your current site (optional)
cd /path/to/hirolemo.github.io
git checkout -b old-site-backup
git push origin old-site-backup

# 2. Go back to main and DELETE EVERYTHING except .git
git checkout main
rm -rf * .*   # Deletes all files (but .git stays safe)
# Or manually delete all files EXCEPT the .git folder

# 3. Copy all files from mohirole-terminal-portfolio folder
# (Extract the tar.gz or copy the folder)
cp -r /path/to/mohirole-terminal-portfolio/* ./
cp -r /path/to/mohirole-terminal-portfolio/.github ./
cp -r /path/to/mohirole-terminal-portfolio/.gitignore ./

# 4. Commit and push
git add .
git commit -m "Switch to terminal-style portfolio"
git push origin main

# 5. Wait 2-3 minutes for GitHub Actions to deploy
# Check the "Actions" tab in your GitHub repo
```

### METHOD 2: Fresh Start

If you want to start completely fresh:

```bash
# Delete the old repo on GitHub
# Create new repo: hirolemo.github.io
# Upload these files
# Push to GitHub
```

## 🎨 What It Looks Like

```
┌─────────────────────────────────────────┐
│ Mohamed Hirole | Software Engineer      │
│─────────────────────────────────────────│
│                                         │
│ Welcome to Mohamed Hirole's Terminal!   │
│                                         │
│ Type 'help' to see available commands.  │
│                                         │
│ ➜ ~ |                                   │
│                                         │
└─────────────────────────────────────────┘
```

- **Left side**: Interactive terminal where users type commands
- **Right side**: Content displays based on commands
- **Matrix green** color scheme (like the movie!)
- **Monospace font** (Courier New)

## 💻 Commands Users Can Type

- `help` - Shows all commands
- `about` - Your bio and introduction
- `experience` - Work history (Amazon, Twitch)
- `projects` - UofT Aerospace, NSBE
- `skills` - Technical skills
- `education` - University of Toronto
- `contact` - Email, LinkedIn, GitHub
- `clear` - Clears the terminal

## 🔧 Local Testing (Optional)

Want to test before deploying?

```bash
# Install Node.js from nodejs.org

# Navigate to the folder
cd mohirole-terminal-portfolio

# Install dependencies
npm install

# Run locally
npm start

# Opens at http://localhost:3000
```

## 📱 Mobile Version

On mobile (< 1024px width), the terminal sidebar hides and users navigate via the links on the page.

## ✏️ How to Customize

All your personal info is in the `src/pages/` folder:

- `About.tsx` - Your bio
- `Experience.tsx` - Work history
- `Projects.tsx` - Projects
- `Skills.tsx` - Technical skills
- `Education.tsx` - School info
- `Contact.tsx` - Contact details

Just edit these files and redeploy!

## 🎨 Changing Colors

Want different colors? Edit these in the files:

- **Background**: `#1e1e1e` (dark gray)
- **Text**: `#00ff00` (matrix green)
- **Links**: `#4493f8` (blue)

Search for these hex codes and replace with your preferred colors.

## ❓ Troubleshooting

### Site shows README instead of terminal
- GitHub Actions hasn't run yet
- Check "Actions" tab in GitHub
- Make sure gh-pages branch exists
- Go to Settings → Pages → Source: gh-pages

### Terminal not working
- Clear browser cache
- Check browser console for errors
- Make sure all files uploaded correctly

### Can't type in terminal
- Click anywhere on the left terminal area
- The input should focus automatically

## 🌟 This vs Previous Version

**Old version (first one I made)**:
- Standard portfolio layout
- Purple gradient background
- Traditional navigation

**New version (this one)**:
- Terminal/CLI interface
- Green-on-black theme
- Type commands to navigate
- More unique and developer-focused

## 📸 Expected Result

Your site at `hirolemo.github.io` will look like a real terminal. Visitors can type commands to explore your portfolio - way cooler than a regular website!

---

**Need help?** Check the main README.md for more details!

**Ready to deploy?** Use METHOD 1 above to replace your existing site! 🚀
