# Nike React Store

A simple Nike-style storefront built with React, Vite and React Router.

## Run locally

1. Extract this ZIP.
2. Open the `nike-react-clean` folder in VS Code.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

## Project structure

```text
nike-react-clean/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Footer.jsx
│   │   ├── Footer.css
│   │   ├── ProductCard.jsx
│   │   └── ProductCard.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Shop.jsx
│   │   ├── Shop.css
│   │   ├── ProductDetails.jsx
│   │   ├── ProductDetails.css
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Login.css
│   │   ├── Signup.css
│   │   ├── NotFound.jsx
│   │   └── NotFound.css
│   ├── styles/
│   │   ├── global.css
│   │   └── app.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Notes

- Product lists use the existing `ayugear.onrender.com` API endpoints from the original project.
- Login and signup are frontend forms only. Connect your authentication API to make account creation and login functional.
- The Add to Bag button is a simple demo interaction.
