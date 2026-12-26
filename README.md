# FitSync

A gym website with five pages: home, products, blog, gallery and membership.

**[Live demo](https://muhammadhussain29.github.io/FitSync/)**

![FitSync home page](preview/home.jpg)

## Features

- Client-side routing with React Router, including direct links to every page on GitHub Pages
- Product pages split into featured items, supplements and accessories
- Cart with quantities, totals and removal
- Photo gallery that sizes tiles by the shape of each photo and loads more on request
- Trainers, reviews, FAQ and membership plans
- Works on phones and desktops

This is a front-end demo. The cart lasts until the page is reloaded, the forms don't send anything, and the products, people and prices are sample content.

## Built with

React 18, React Router 7, Vite, Tailwind CSS 4, Lucide and React Icons.

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/muhammadhussain29/FitSync.git
cd FitSync
npm install
npm run dev
```

Vite prints the address, usually `http://localhost:5173/FitSync/`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Serves the build |
| `npm run lint` | Runs ESLint |
| `npm run deploy` | Builds and publishes to GitHub Pages |

## Project structure

```
src/
├── assets/                   Background images
├── components/
│   ├── layout/               Navbar, page headers and footer
│   ├── sections/             The sections used by the pages
│   └── cart/                 Cart panel and floating buttons
├── context/ProductData.jsx   The product list
├── data/content.js           Other text and images
├── hooks/useCart.js          Cart items and totals
└── pages/                    One file per page
```

## More screenshots

| Products | Blog |
| --- | --- |
| ![Products page](preview/product.jpg) | ![Blog page](preview/blog.jpg) |
| **Gallery** | **Membership** |
| ![Gallery page](preview/gallery.jpg) | ![Membership page](preview/join.jpg) |

## Author

[Muhammad Hussain](https://www.linkedin.com/in/muhammad-hussain-mughal-213069248/)
