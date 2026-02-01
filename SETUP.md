# Mohamed Hirole Portfolio - Setup Instructions

## Quick Start

1. **Create a new GitHub repository**
   - Repository name: `hirolemo.github.io` (or your-username.github.io)
   - Make it public
   - Don't initialize with README (you already have one)

2. **Upload these files to your repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/hirolemo/hirolemo.github.io.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages
   - Source: Deploy from a branch
   - Branch: gh-pages
   - Folder: / (root)
   - Click Save

4. **Set up GitHub Actions** (already configured)
   - The deployment workflow will automatically run when you push to main
   - It will build your site and deploy to the gh-pages branch

## Local Development

1. **Install Node.js** (v14 or higher)
   - Download from: https://nodejs.org/

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm start
   ```
   - Opens at http://localhost:3000
   - Hot reload enabled

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```

## Customization Guide

### Update Personal Information
Edit `src/data/profile.ts`:
- name, title, email, phone
- LinkedIn and GitHub URLs
- Bio

### Update Experience
Edit `src/data/experience.ts`:
- Add/remove positions
- Update achievements
- Modify dates

### Update Projects
Edit `src/data/projects.ts`:
- Add your projects
- Update descriptions

### Update Skills
Edit `src/data/skills.ts`:
- Add/remove technical skills
- Update education info

### Styling
Modify CSS files in:
- `src/components/*.css` - Component styles
- `src/styles/*.css` - Global styles
- `src/pages/*.css` - Page styles

### Colors
Main gradient: Purple/Blue (#667eea to #764ba2)
To change, edit:
- `src/styles/App.css` - Background gradient
- `src/components/Header.css` - Header gradient
- Component CSS files - Accent colors

## Troubleshooting

### Build fails
- Check Node.js version (should be 14+)
- Delete node_modules and package-lock.json
- Run `npm install` again

### GitHub Pages not updating
- Check GitHub Actions tab for build status
- Ensure gh-pages branch exists
- Verify Pages settings point to gh-pages branch

### Local development issues
- Clear browser cache
- Check console for errors
- Ensure all dependencies installed

## File Structure
```
mohirole-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # React components
│   │   ├── Header.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Navigation.tsx
│   │   └── *.css               # Component styles
│   ├── data/                   # Data files (EDIT THESE!)
│   │   ├── profile.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── pages/                  # Page components
│   │   ├── Home.tsx
│   │   └── Home.css
│   ├── styles/                 # Global styles
│   │   ├── App.css
│   │   └── index.css
│   ├── App.tsx                 # Main app component
│   └── index.tsx               # Entry point
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Need Help?

If you encounter issues:
1. Check the GitHub repository issues
2. Review React and TypeScript documentation
3. Ensure all files are properly uploaded
4. Verify GitHub Actions workflow completed successfully

## Going Live

Your site will be available at:
- https://hirolemo.github.io (once deployed)

To use a custom domain:
1. Add a CNAME file to the public folder
2. Update your domain's DNS settings
3. Configure custom domain in GitHub Pages settings

Happy coding! 🚀
