# Fitness App

Fitness App is an ongoing full stack learning project by Sergi Chitadze. I built it to practice connecting a React interface to an Express API, validating data at both layers, and storing account profiles in SQLite. After signing in, users can view their profile and see estimates for BMI, basal metabolic rate (BMR), and daily calorie needs (TDEE).

[Open the live demo](https://fitness-app-demo-selty2.vercel.app/) · [View my portfolio](https://sergi-chitadze-portfolio.vercel.app/)

The public demo stores accounts in a separate SQLite database. Use fictional profile details and a password you do not use elsewhere.

## Current features

- Account registration, login, and logout through a responsive React interface.
- Controlled dropdowns for sex and activity level, with styles that match the other form controls.
- Separate frontend and backend JavaScript validation utilities.
- React state for displaying form errors, alongside messages returned by the API.
- Password hashing and verification with bcrypt. Successful API responses exclude the password field.
- Profile display with BMI, BMR, and estimated daily calories calculated in the browser.

## Stack and architecture

| Layer | Tools and responsibilities |
| --- | --- |
| Frontend (`fitness-app/`) | React, Vite, Axios, and CSS. Components collect inputs, AuthContext manages sign-in state, and Axios sends requests to the configured API. |
| Backend (`fitness-api/`) | Node.js, Express, and CORS. Routes parse JSON, validate registration data, and handle account creation and login. |
| Data and passwords | SQLite through `better-sqlite3` stores account profiles. bcrypt hashes passwords before storage and verifies them at login. |
| Hosting | Vercel serves the frontend. Alwaysdata runs Express with a separate persistent demo database. |

## Registration and validation

1. The form keeps inputs and dropdown selections in React state. On submit, the frontend validator checks the fields and displays the first error before sending a request.
2. Express checks the request body and runs its own validator. It checks field types and values, including a password of at least eight characters, a valid birthdate that is not in the future, positive finite weight and height, and an allowed activity level.
3. If validation passes, the API checks for a duplicate username, hashes the password, and saves the profile. A successful response signs the user in and displays the profile.

## API endpoints

| Method and path | Behavior |
| --- | --- |
| `GET /` | Returns a plain-text response for a basic API availability check. |
| `POST /auth/register` | Accepts a JSON profile and returns it on success (`200`). Returns `400` for an invalid request body, `422` for invalid fields, and `409` for an existing username. |
| `POST /auth/login` | Accepts `username` and `password`. Returns the profile on success (`200`) or `401` for invalid credentials. |

Logout clears the frontend's sign-in state. It has no API endpoint.

Registration fields are `username`, `password`, `fullname`, `sex` (`male` or `female`), `birthdate` (`YYYY-MM-DD`), `weight` (kg), `height` (cm), and `activityLevel`. The accepted activity values are `sedentary`, `lightlyActive`, `moderatelyActive`, `veryActive`, and `extraActive`.

## Run locally

Use Node.js 24 and npm. Clone the repository, then run the frontend and backend in separate terminals.

```sh
git clone https://github.com/Selty-tech/Fitness-App.git
cd Fitness-App/fitness-api
npm ci
node server.js
```

In another terminal, from the repository root:

```sh
cd fitness-app
npm ci
npm run dev
```

Open the URL Vite prints. The development frontend uses `http://localhost:3000` by default. Set `VITE_API_BASE_URL` to use another API origin. The API creates `fitness.db` in its working directory unless `FITNESS_DB_PATH` points elsewhere. Keep databases, backups, and private configuration out of Git.

Run `npm run lint` and `npm run build` from `fitness-app/`. See the [deployment notes](fitness-app/README.md#portfolio-demo-deployment) for Vercel and Alwaysdata settings.

## Development progress and roadmap

The [validation milestone](https://github.com/Selty-tech/Fitness-App/commit/c1575fd9b5446b6b830a964596ce81f5a7ce1dda) adds validation on both sides of registration, state-based error messages, and styled dropdowns. I exercised registration responses manually with curl and PowerShell, including invalid data and duplicate usernames.

Areas I want to explore next include automated tests for validation rules and API responses, clearer accessible form feedback, and how to handle sign-in state when the page reloads.

## My Learning Approach

This is an independently developed learning project. I study programming concepts before implementing them, write the application functionality myself, and manually test and debug my code. I use AI as a learning mentor to discuss concepts and help me reason through problems. I have also used it for documentation, deployment, and earlier responsive design improvements. I write the core application functionality myself.
