# Little Lemon – Table Reservation App

A responsive, accessible React web app for **Little Lemon**, a family-owned Mediterranean restaurant in Chicago. Its main feature is an online table booking system.

Built as the capstone project for the Meta Front-End Developer course.

![Little Lemon homepage](docs/screenshots/home-desktop.png)

---

## Features

- **Homepage**: hero, this week's specials, customer testimonials and an About section
- **Menu page**: dish cards with names, descriptions and prices, grouped into starters, mains and desserts
- **Contact page**: address, phone, email and opening hours
- **Table booking form** with:
  - date, time, number of guests and occasion
  - customer details: name, email, optional phone number and special requests
  - available times that change with the chosen date
  - clear error messages that appear when you leave a field or try to submit
  - focus that moves to the first field with a problem
- **Confirmation page** that shows the booking details
- **Saved bookings**: bookings are stored in the browser (`localStorage`), so:
  - a time you have already booked is no longer offered for that date
  - your upcoming bookings appear on the booking page
  - the confirmation page still works after a page refresh
- **Responsive design** for mobile, tablet and desktop, with a mobile menu
- **Accessibility**: semantic HTML, labelled fields, ARIA where it is needed, a skip link, visible focus styles and full keyboard support

## Built with

- [React 19](https://react.dev/) with hooks (`useState`, `useReducer`, `useEffect`, `useRef`)
- [React Router](https://reactrouter.com/) for page navigation
- [Vite](https://vite.dev/) for development and builds
- [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for unit tests
- Plain CSS with design tokens (CSS custom properties) and a reusable CSS grid

---

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) **20.19 or newer** (or 22.12+). Check with `node -v`.
- npm (comes with Node.js)
- [Git](https://git-scm.com/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/<your-username>/little-lemon-capstone.git
   cd little-lemon-capstone
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the address shown in the terminal (usually <http://localhost:5173>).

### Available scripts

| Command              | What it does                                    |
| -------------------- | ----------------------------------------------- |
| `npm run dev`        | Starts the app in development mode              |
| `npm test`           | Runs all unit tests once                        |
| `npm run test:watch` | Re-runs tests every time you save a file        |
| `npm run build`      | Creates a production build in the `dist` folder |
| `npm run preview`    | Serves the production build locally             |
| `npm run lint`       | Checks the code for common problems             |

---

## Running the tests

```bash
npm test
```

There are **71 tests in 6 files**:

| Test file                                 | What it checks                                                                                                             |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `src/components/BookingForm.test.jsx`     | Labels, HTML5 validation attributes, time options, blur and submit errors, focus handling, valid and failed submissions    |
| `src/App.test.jsx`                        | Page landmarks, navigation, mobile menu, menu and contact pages, 404 page, the full booking flow, the confirmation page after a refresh             |
| `src/utils/validateBooking.test.js`       | Every validation rule and edge case (past dates, 0 or 11 guests, decimals, invalid email or phone, and more)                |
| `src/utils/availableTimes.test.js`        | `initializeTimes` and `updateTimes`, removal of booked times and of times that have already passed today                  |
| `src/utils/bookingStorage.test.js`        | Saving and reading bookings, corrupted data, full or blocked storage                                                       |
| `src/api/bookingApi.test.js`              | `fetchAPI` and `submitAPI`                                                                                                 |

---

## How the booking system works

1. `Main.jsx` keeps the list of available times with `useReducer`:
   - `initializeTimes()` loads today's times.
   - `updateTimes(state, action)` loads new times when the date changes or after a booking is saved.
2. `BookingForm.jsx` keeps the form values in `useState`. When the date changes, it calls `dispatch({ type: 'date_changed', date })`.
3. On submit, the form checks every field with `validateBooking()`:
   - If something is wrong, it shows messages and moves focus to the first problem.
   - If everything is valid, it calls `submitForm()`.
4. `submitForm()` sends the booking to `submitAPI`, saves it to `localStorage` and opens `/confirmed`.

### Validation rules

| Field            | Rule                                                                     |
| ---------------- | ------------------------------------------------------------------------ |
| Date             | Required, a real date, not in the past, at most 90 days ahead            |
| Time             | Required, and must be one of the free times for that date                |
| Guests           | Required, a whole number from 1 to 10                                    |
| Occasion         | Must be one of the listed options                                        |
| Full name        | Required, 2–50 characters                                                |
| Email            | Required, a valid email address                                          |
| Phone            | Optional; if filled in, 7–15 digits                                      |
| Special requests | Optional, up to 300 characters                                           |

### About the API

The course provides a mock API script (`fetchAPI` and `submitAPI`). This project includes the same logic as a local module, `src/api/bookingApi.js`, so the app and its tests work offline and do not depend on an external script.

> **This is a demo.** There is no real booking backend. `submitAPI` always accepts the booking, and bookings are saved only in your own browser. The confirmation page says this clearly.

---

## Project structure

```
src/
├── api/          Mock booking API (fetchAPI, submitAPI)
├── assets/       Logo and images
├── components/   Reusable UI parts (Header, Nav, BookingForm, FormField, ...)
├── data/         Static content (navigation links, menu, restaurant details, testimonials)
├── hooks/        Custom hooks (usePageTitle)
├── pages/        One component per route (HomePage, BookingPage, ...)
├── utils/        Booking logic: validation, available times, storage, dates
├── index.css     Design tokens, grid and all styles
├── App.jsx       Page layout (header, main, footer)
└── main.jsx      App entry point with the router
```

## Accessibility

- Semantic landmarks: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `address`
- One `h1` per page, with headings in logical order
- Every form control has a `<label>`. Hints and errors are linked with `aria-describedby`.
- Invalid fields get `aria-invalid="true"`. Form-level messages use `role="alert"`.
- Related fields are grouped with `fieldset` and `legend`.
- The mobile menu button uses `aria-expanded` and `aria-controls`.
- The current page is marked with `aria-current="page"`.
- A "Skip to main content" link is the first thing you reach with the Tab key.
- After changing page, focus moves to the main content.
- Visible focus outline on every interactive element
- Text colours meet WCAG AA contrast. The salmon price text was darkened for this reason.
- Respects the "reduce motion" setting
- Checked with axe-core: no violations on the home, booking and confirmation pages

## Design

The styling follows the Little Lemon style guide:

- **Colours**: primary green `#495E57`, yellow `#F4CE14`, salmon `#EE9972`, peach `#FBDABB`, light grey `#EDEFEE`, dark grey `#333333`
- **Fonts**: Markazi Text for titles, Karla for body text
- **Breakpoints**: the layout uses a fluid grid. The navigation collapses below 860px, and the hero and About sections switch to two columns from 768px.

> **Images:** the files in `src/assets/` are simple placeholder illustrations. Replace them with the official course images (keep the same file names) to match the Figma design exactly.

---

## Screenshots

| Desktop – booking form                                   | Validation errors                                      |
| -------------------------------------------------------- | ------------------------------------------------------ |
| ![Booking form](docs/screenshots/booking-desktop.png)    | ![Form errors](docs/screenshots/booking-errors.png)    |

| Confirmation                                              | Mobile – home                                      | Mobile – booking                                         |
| --------------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------------- |
| ![Confirmation](docs/screenshots/confirmation.png)        | ![Mobile home](docs/screenshots/home-mobile.png)   | ![Mobile booking](docs/screenshots/booking-mobile.png)   |

| Menu page                                          | Contact page                                             |
| -------------------------------------------------- | -------------------------------------------------------- |
| ![Menu](docs/screenshots/menu-desktop.png)         | ![Contact](docs/screenshots/contact-desktop.png)         |

More screenshots, including tablet sizes, are in [`docs/screenshots`](docs/screenshots).

---

## Pushing to GitHub

1. Create a new, empty repository on GitHub called `little-lemon-capstone` (do not add a README).
2. In the project folder, run:

   ```bash
   git remote add origin https://github.com/<your-username>/little-lemon-capstone.git
   git push -u origin main
   ```

In VS Code you can also open the **Source Control** panel and choose **Publish to GitHub**.

## Deployment

`npm run build` creates a static site in the `dist` folder that any static host can serve.

- **Netlify or Vercel**: import the GitHub repository. Build command: `npm run build`. Output folder: `dist`.
- This app uses client-side routing, so the host must send every address to `index.html`. `public/_redirects` already does this for Netlify, and `vercel.json` does it for Vercel.

---

## License

Created for educational purposes as part of the Meta Front-End Developer Professional Certificate.
