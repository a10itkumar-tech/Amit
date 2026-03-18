# Smart Vision IT Solution IoT App

This repository contains a lightweight web-based IoT dashboard for **Smart Vision IT Solution**.
The app is branded for the business and prepared to connect with an **ESP RainMaker** backend so users can control:

- Living room light
- Bedroom light
- Main hall fan

## Features

- Smart Vision IT Solution branding and contact details
- ESP RainMaker connection form for base URL and access token
- Device cards for light switches and fan power/speed control
- Activity log showing local updates and backend sync events
- Responsive glassmorphism UI for desktop and mobile

## Contact

- Phone: [9818429568](tel:9818429568)
- Email: [svitsolution@outlook.com](mailto:svitsolution@outlook.com)

## Run locally

Because the project is a static web app, you can run it with any static server. For example:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173` in your browser.

## ESP RainMaker integration note

The `script.js` file includes a `RainMakerClient` abstraction that is ready for wiring into your actual ESP RainMaker API flow. Replace the simulated `connect()` and `updateDevice()` methods with your production API requests and authentication handling when your backend credentials and node schema are available.
