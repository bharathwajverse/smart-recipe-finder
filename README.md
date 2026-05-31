# 🍳 Smart Recipe Finder

A modern, responsive recipe search application built with React and Vite. Discover delicious recipes from around the world, save your favorites, and explore detailed cooking instructions — all with a beautiful dark/light themed UI.

🔗 **Repository:** [github.com/bharathwajverse/smart-recipe-finder](https://github.com/bharathwajverse/smart-recipe-finder)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

## ✨ Features

- 🔍 **Recipe Search** — Search thousands of recipes powered by [TheMealDB](https://www.themealdb.com/) API
- 🌗 **Dark / Light Theme** — Toggle between themes with persistent preference
- 🔐 **Authentication** — Sign up and log in with a protected saved-recipes route
- ❤️ **Save Favorites** — Bookmark recipes to revisit later
- 📖 **Recipe Details** — View ingredients, measurements, instructions, and video tutorials in a modal
- 📱 **Responsive Design** — Works seamlessly across desktop, tablet, and mobile
- 🔔 **Toast Notifications** — Friendly feedback for user actions
- ⚡ **Fast & Lightweight** — Built with Vite for instant HMR and optimized builds

## 🛠️ Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite 8
- **Routing:** React Router DOM 7
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **API:** [TheMealDB](https://www.themealdb.com/api.php)
- **Linting:** ESLint 10

## 📁 Project Structure

```
reciepefinder/
├── public/                 # Static assets (favicons, icons)
├── src/
│   ├── assets/             # Images and SVGs
│   ├── components/         # Reusable UI components
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── RecipeCard.jsx
│   │   ├── RecipeList.jsx
│   │   ├── RecipeModal.jsx
│   │   └── SearchBar.jsx
│   ├── context/            # React context providers
│   │   └── AuthContext.jsx
│   ├── pages/              # Route-level page components
│   │   ├── Home.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   └── SavedRecipesPage.jsx
│   ├── App.jsx             # Root component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── index.html              # HTML template
├── package.json
├── vite.config.js
└── eslint.config.js
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher (or **yarn** / **pnpm**)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/bharathwajverse/smart-recipe-finder.git
   cd smart-recipe-finder
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📜 Available Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start the development server with HMR        |
| `npm run build`   | Build the production bundle into `dist/`     |
| `npm run preview` | Preview the production build locally         |
| `npm run lint`    | Run ESLint across the project                |

## 🌐 Deployment

This project can be deployed to any static-hosting platform.

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Drag the dist/ folder into the Netlify dashboard,
# or use the Netlify CLI:
netlify deploy --prod --dir=dist
```

### GitHub Pages

```bash
npm run build
# Push the dist/ folder to a gh-pages branch
```

## 🔑 Environment Variables

This project currently uses the free public **TheMealDB** API and does not require any environment variables. If you fork it and add features that need secrets (e.g. analytics, custom auth backend), copy `.env.example` to `.env` and fill in the values.

```bash
cp .env.example .env
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow, and please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature-amazing-feature`)
5. Open a Pull Request

## 🐛 Reporting Issues

Found a bug or have a suggestion? Please [open an issue](../../issues/new/choose) using one of the provided templates.

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgements

- [TheMealDB](https://www.themealdb.com/) for the free recipe API
- [Lucide](https://lucide.dev/) for the icon set
- [React Hot Toast](https://react-hot-toast.com/) for elegant notifications
- The React and Vite communities for excellent tooling

---

Made with ❤️ using React + Vite
