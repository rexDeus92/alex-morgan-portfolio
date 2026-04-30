# Alex Morgan - Portfolio Website 🚀

[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-181717?style=for-the-badge&logo=github)](https://rexdeus92.github.io/alex-morgan-portfolio)

A modern, responsive portfolio website for a frontend web developer. Features a sleek dark theme with teal accents, smooth animations, and a professional layout showcasing skills, projects, and contact information.

**🌐 Live Demo:** [https://rexdeus92.github.io/alex-morgan-portfolio](https://rexdeus92.github.io/alex-morgan-portfolio)

## ✨ Features

- **Responsive Design** - Looks great on desktop, tablet, and mobile devices
- **Dark Theme** - Modern dark color scheme with teal accent colors
- **Smooth Animations** - Scroll-triggered animations and hover effects
- **Mobile Navigation** - Hamburger menu for mobile devices
- **Active Nav Highlighting** - Current section highlighted in navigation
- **Contact Form** - Functional contact form with validation
- **Skill Cards** - Interactive cards showcasing technical skills
- **Project Showcase** - Portfolio grid with project cards and links

## 🛠️ Tech Stack

- **HTML5** - Semantic markup with accessibility best practices
- **CSS3** - Custom properties, Flexbox, Grid, animations
- **JavaScript (ES6+)** - Vanilla JS for interactivity, no frameworks
- **Google Fonts** - Inter font family for clean typography

## 📁 Project Structure

```
alex-morgan-portfolio/
├── index.html      # Main HTML file
├── style.css       # All styles with CSS variables
├── script.js       # JavaScript for interactions
└── .gitignore      # Git ignore rules
```

## 🚀 Getting Started

### Option 1: Direct Open
Simply open `index.html` in your web browser.

### Option 2: Local Server (Recommended)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## 🎨 Customization

### Change Colors
Edit the CSS variables in `style.css`:

```css
:root {
    --color-accent-primary: #14b8a6;  /* Teal accent */
    --color-bg-primary: #0f172a;      /* Dark background */
    --color-text-primary: #f1f5f9;    /* Light text */
}
```

### Update Content
- **Personal Info**: Edit name, bio, and stats in `index.html`
- **Skills**: Modify skill cards in the Skills section
- **Projects**: Update project cards with your work
- **Social Links**: Update LinkedIn, GitHub, and email links

## 📱 Sections

1. **Hero** - Introduction with greeting and CTA buttons
2. **About** - Bio, photo placeholder, and statistics
3. **Skills** - 6 skill cards with icons and descriptions
4. **Portfolio** - 4 project cards with tags and links
5. **Contact** - Contact form and social links

## 🌐 Deployment

### GitHub Pages
1. Push to GitHub repository
2. Go to Settings → Pages
3. Select branch and folder
4. Your site will be live at `https://username.github.io/repo-name`

### Netlify
1. Drag and drop folder to Netlify
2. Or connect GitHub repo for auto-deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in project directory
3. Follow prompts to deploy

## 📄 License

MIT License - Feel free to use this template for your own portfolio!

## 🤝 Contributing

Found a bug or want to suggest improvements? Feel free to open an issue or PR.

---

**Built with ❤️ by Alex Morgan**
