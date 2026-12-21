# PH-Tube

A vanilla JavaScript video browsing web application styled with Tailwind CSS and daisyUI that fetches categories, videos, search results, and video details from the Programming Hero API.

## Overview

PH-Tube provides a lightweight video gallery without a build step or frontend framework. It dynamically populates category filter buttons, renders responsive video cards with formatted upload timestamps, supports title search as you type, and opens a modal dialog to view full video descriptions.

## Live Demo

- [https://nirob357.github.io/ph-tube/](https://nirob357.github.io/ph-tube/)

## Features

- Dynamic category filter buttons loaded from the API with active-state highlighting (`CSS-files/styles.css`).
- Responsive video grid (`1` column on mobile, `2` on medium screens, `4` on large screens).
- Video cards displaying thumbnail, formatted upload age (`convertTime` in `timeConverter.js`), title, author avatar and name, verified badge icon, and view count.
- Real-time title search driven by the `#searchField` `keyup` listener.
- Video details modal (`#customModal`) displaying the thumbnail and full description fetched per video ID.
- Empty-state illustration and message when no videos match a category or search query.

> **Note:** A `SORT` button is rendered in the top navigation bar as part of the layout, but sorting logic is not wired up yet.

## Tech Stack

- HTML5
- CSS3 (`CSS-files/styles.css`)
- Vanilla JavaScript (Fetch API, DOM manipulation)
- Tailwind CSS v4 (Browser CDN)
- daisyUI v5 (CDN)

## Project Structure

```text
assets/
  Icon.png                  Empty-state graphic
  Logo.png                  Header logo
CSS-files/
  styles.css                Active category button styling
javascript-files/
  timeConverter.js          Converts posted seconds into "X hour Y minute Z second ago"
  video.js                  API fetching, card rendering, search, and details modal
index.html                  Page markup, CDN links, and modal container
```

## API Endpoints

The app consumes the external Programming Hero PH-Tube API:

- `GET https://openapi.programming-hero.com/api/phero-tube/categories`
- `GET https://openapi.programming-hero.com/api/phero-tube/category/{id}`
- `GET https://openapi.programming-hero.com/api/phero-tube/videos?title={searchTitle}`
- `GET https://openapi.programming-hero.com/api/phero-tube/video/{video_id}`

> **Availability:** These endpoints are hosted externally; live data loading depends on upstream API availability.

## Getting Started

No installation or build step is required.

```bash
git clone https://github.com/nirob357/ph-tube.git
cd ph-tube
```

Open `index.html` directly in a web browser (or serve the directory with any static HTTP server).
