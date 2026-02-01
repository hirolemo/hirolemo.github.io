# Mohamed Hirole - Terminal Portfolio

A terminal-style portfolio website inspired by classic command-line interfaces. Built with React, TypeScript, and Styled-Components.

## 🚀 Live Demo

Visit: [hirolemo.github.io](https://hirolemo.github.io)

## ✨ Features

- **Interactive Terminal Interface**: Type commands to navigate
- **Command-Line Navigation**: Use familiar terminal commands
- **Responsive Design**: Works on all devices
- **Clean Terminal Aesthetic**: Matrix-green terminal theme

## 🎮 Available Commands

```bash
help        # Show all available commands
about       # Learn about Mohamed
experience  # View work experience
projects    # View projects and extracurriculars
skills      # View technical skills
education   # View education
contact     # Get contact information
clear       # Clear terminal
```

## 🛠️ Tech Stack

- React 18
- TypeScript
- Styled-Components
- React Router
- GitHub Pages

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/hirolemo/hirolemo.github.io.git

# Navigate to directory
cd hirolemo.github.io

# Install dependencies
npm install

# Start development server
npm start
```

The site will open at `http://localhost:3000`

## 🚢 Deployment

### Automatic Deployment (GitHub Actions)

This project is configured with GitHub Actions for automatic deployment:

1. Push to `main` branch
2. GitHub Actions builds the project
3. Deploys to `gh-pages` branch automatically

### Manual Deployment

```bash
npm run deploy
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Terminal.tsx      # Interactive terminal component
│   └── Layout.tsx        # Page layout with sidebar
├── pages/
│   ├── About.tsx         # Home/About page
│   ├── Experience.tsx    # Work experience
│   ├── Projects.tsx      # Projects & extracurriculars
│   ├── Skills.tsx        # Technical skills
│   ├── Education.tsx     # Education information
│   └── Contact.tsx       # Contact information
├── App.tsx               # Main app with routing
└── index.tsx             # Entry point
```

## 🎨 Customization

To customize with your own information:

1. Edit the page components in `src/pages/`
2. Update contact info in `Contact.tsx`
3. Modify terminal commands in `Terminal.tsx`
4. Adjust styling in styled-components

## 🌈 Terminal Theme

- Background: `#1e1e1e` (Dark gray)
- Text: `#00ff00` (Matrix green)
- Links: `#4493f8` (GitHub blue)
- Font: Courier New (monospace)

## 📧 Contact

- **Email**: hirole.mohamed@gmail.com
- **LinkedIn**: [linkedin.com/in/mohirole](https://linkedin.com/in/mohirole)
- **GitHub**: [github.com/hirolemo](https://github.com/hirolemo)

## 📄 License

MIT License - feel free to use this template for your own portfolio!

---

**Built with ❤️ by Mohamed Hirole**

*Type `help` to get started!*
