# Personal Portfolio Management System

**Name:** Ismail Bolat
**Group:** SE-2512

## Objective
A backend application built with Node.js and Express.js for managing portfolio profiles, using MVC, modular routing, middleware and error handling.

## Setup
```
npm install
npm start
```
The server runs at http://localhost:3000. Data is stored in memory and resets on restart.

## Implementation steps
1. Initialized the project with `npm init -y` and installed Express.
2. Created the server in `app.js` with `express.json()`.
3. Model (`models/`) manages data, controllers (`controllers/`) handle requests and responses.
4. Routes are defined with `express.Router()` in `routes/profileRoutes.js`.
5. Added logging, validation and centralized error handling (`middleware/`).
6. Tested all endpoints in Postman.

## API
| Method | Endpoint | Description | Status codes |
|---|---|---|---|
| GET | /api/profiles | All profiles | 200 |
| GET | /api/profiles/:id | One profile | 200, 404 |
| POST | /api/profiles | Create | 201, 400 |
| PUT | /api/profiles/:id | Update (all fields) | 200, 400, 404 |
| DELETE | /api/profiles/:id | Delete | 200, 404 |

Unexpected server errors return 500.

Request body:
```json
{"name":"Ali","email":"ali@example.com","title":"Developer","biography":"Student"}
```

## Screenshots

### Project setup and server start
![Project setup and server start](screenshots/01-start.png)

### Create profile (201)
![Create profile (201)](screenshots/02-post.png)

### Get all profiles (200)
![Get all profiles (200)](screenshots/03-get-all.png)

### Get profile by ID (200)
![Get profile by ID (200)](screenshots/04-get-one.png)

### Update profile (200)
![Update profile (200)](screenshots/05-put.png)

### Delete profile (200)
![Delete profile (200)](screenshots/06-delete.png)

### Missing fields (400)
![Missing fields (400)](screenshots/07-missing.png)

### Invalid email (400)
![Invalid email (400)](screenshots/08-email.png)

### Malformed JSON (400)
![Malformed JSON (400)](screenshots/09-json.png)

### Profile not found (404)
![Profile not found (404)](screenshots/10-no-profile.png)

### Unknown route (404)
![Unknown route (404)](screenshots/11-no-route.png)

## Summary
In this assignment I built a REST API for managing portfolio profiles with Express.js, using the MVC pattern and modular routing. I tested all CRUD operations and error cases in Postman. I learned how middleware validates requests and how centralized error handling returns proper status codes.
