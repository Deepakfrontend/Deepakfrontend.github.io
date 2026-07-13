# Deepak Kumar Portfolio

Animated React + TypeScript portfolio for Deepak Kumar, built with Vite.

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## GitHub Pages

This repo includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

After the project is pushed to GitHub:

1. Open the GitHub repository.
2. Go to `Settings` -> `Pages`.
3. Set `Source` to `GitHub Actions`.
4. Push to `main`.

The workflow sets the correct Vite base path automatically for both:

- `Deepakfrontend.github.io`
- any normal project repository, such as `portfolio`
