# PH-Tube

A video browsing web app built with vanilla JavaScript. It loads video categories and videos from a public API, filters videos by category, searches by title, and formats upload times in a readable way.

## Features

- Category buttons loaded dynamically from the API
- Video cards with thumbnail, author, verified badge, and views
- Search videos by title
- Converts upload time to a readable format (`timeConverter.js`)
- Empty-state message for categories with no videos

## API

- `https://openapi.programming-hero.com/api/phero-tube/categories`
- `https://openapi.programming-hero.com/api/phero-tube/category/{id}`

## Built with

HTML · CSS · JavaScript (Fetch API, DOM)

## Run locally

Open `index.html` in a browser.
