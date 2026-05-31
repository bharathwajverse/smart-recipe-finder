# Contributing to Recipe Finder

First off — thank you for taking the time to contribute! 🎉

The following is a set of guidelines for contributing to Recipe Finder. These are mostly guidelines, not rules — use your best judgment, and feel free to propose changes to this document in a pull request.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)
- [Commit Messages](#commit-messages)

## Code of Conduct

This project and everyone participating in it is governed by the [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you agree to uphold it.

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating a bug report, please check the [existing issues](../../issues) to avoid duplicates. When creating a bug report, please use the **Bug Report** issue template and include:

- A clear, descriptive title
- Steps to reproduce the issue
- The expected vs. actual behavior
- Screenshots, if helpful
- Your environment (OS, browser, Node version)

### 💡 Suggesting Features

Feature suggestions are tracked as GitHub issues. Use the **Feature Request** template and describe:

- The problem your feature would solve
- The proposed solution
- Any alternatives you've considered
- Mockups or examples, if applicable

### 🛠️ Code Contributions

Unsure where to begin? Look for issues tagged:

- `good first issue` — great entry-level issues
- `help wanted` — issues we'd love community help on

## Development Setup

1. **Fork** the repository on GitHub
2. **Clone** your fork locally
   ```bash
   git clone https://github.com/<your-username>/smart-recipe-finder.git
   cd smart-recipe-finder
   ```
3. **Install** dependencies
   ```bash
   npm install
   ```
4. **Create a branch** for your work
   ```bash
   git checkout -b feature/my-feature
   ```
5. **Run the dev server**
   ```bash
   npm run dev
   ```
6. **Make your changes**, then lint
   ```bash
   npm run lint
   ```
7. **Test the production build** before opening a PR
   ```bash
   npm run build
   npm run preview
   ```

## Pull Request Process

1. Update the **README.md** if you've changed user-facing behavior or added a new dependency.
2. Update **CHANGELOG.md** under the `Unreleased` section.
3. Make sure `npm run lint` passes with no errors.
4. Make sure `npm run build` succeeds.
5. Fill out the **Pull Request template** completely.
6. Link any related issues (`Closes #123`).
7. A maintainer will review your PR — please be patient and responsive to feedback.

### PR Title Convention

Use a clear, descriptive title following the format below:

- `feat: add recipe rating system`
- `fix: prevent duplicate saves on rapid clicks`
- `docs: improve installation instructions`
- `refactor: extract recipe-card hover logic into hook`
- `style: align navbar items on mobile`

## Style Guidelines

### JavaScript / React

- Use **functional components** with hooks (no class components).
- Prefer **named exports** for components; `default export` is acceptable for page-level components.
- Use **camelCase** for variables/functions, **PascalCase** for components.
- Keep components small and focused — extract logic into custom hooks when reusable.
- Use **destructuring** for props.
- Follow the rules enforced by the project's ESLint config (`npm run lint`).

### CSS

- Use **kebab-case** for class names.
- Keep styles **scoped per-component** (one `.css` file per component).
- Prefer **CSS variables** (already defined in `index.css`) for colors, spacing, and theming.
- Mobile-first: write base styles first, then layer media queries.

### File Organization

- Components → `src/components/`
- Page-level routes → `src/pages/`
- Context providers → `src/context/`
- Static assets → `src/assets/` (imported) or `public/` (served directly)

## Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<optional scope>): <subject>

<optional body>

<optional footer>
```

**Types:**

- `feat` — a new feature
- `fix` — a bug fix
- `docs` — documentation only changes
- `style` — formatting, missing semicolons, etc. (no code change)
- `refactor` — code change that neither fixes a bug nor adds a feature
- `perf` — performance improvement
- `test` — adding or updating tests
- `chore` — build process, tooling, dependencies

**Examples:**

```
feat(search): add ingredient-based filtering
fix(auth): clear stale token on logout
docs(readme): document deployment to Netlify
```

## Questions?

If you have questions, feel free to open a [discussion](../../discussions) or reach out by opening an issue with the `question` label.

Thanks again for contributing! 💚
