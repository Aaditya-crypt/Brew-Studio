# BrewStudio

A coffee brewing timer built with React, Vite, React Router and Redux Toolkit.
No backend: everything is saved in LocalStorage.

## Run it

1. Install Node.js 18 or newer (https://nodejs.org).
2. Unzip, then open the `brewstudio` folder in VS Code.
3. Open a terminal (Terminal > New Terminal) and run:

       npm install
       npm run dev

4. Open the address shown (usually http://localhost:5173).

Production build: `npm run build`, then `npm run preview`.
If you deploy it, set the host to serve `index.html` for all routes.

## Structure

    src/
      app/store.js        Redux store and LocalStorage saving
      features/           timerSlice, settingsSlice, historySlice
      hooks/useBrewTimer  Countdown side effects (interval, sound, history)
      components/         Reusable UI
      pages/              Dashboard, History, Settings, NotFound
      data/presets.js     Brewing methods and photos
      styles/index.css    Theme and responsive layout

## Notes

- Photos load from Unsplash and fonts from Google Fonts, so they need internet.
  Offline, an icon and system fonts are used instead. To use your own photos,
  put them in `public/` and change `image` in `src/data/presets.js`.
- If the app is closed during a brew, it is completed when you next open it.

<img width="1365" height="645" alt="image" src="https://github.com/user-attachments/assets/2cd82998-7431-429b-9b42-3e06b88a97de" />
<img width="1365" height="645" alt="image" src="https://github.com/user-attachments/assets/3406df82-82fa-4a36-98e4-3ce22a465e47" />
<img width="1365" height="644" alt="image" src="https://github.com/user-attachments/assets/75eb31aa-67c9-4be7-b63c-e731e5958096" />



