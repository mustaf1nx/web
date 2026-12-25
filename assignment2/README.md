# Assignment 2: Web Application Architecture with Express

**Name:** Mustafin Azamat  
**Group:** SE-2510  
**ID:** 251755

## Objective

The goal of this assignment is to build a backend API for a Personal Portfolio Management System using Node.js and Express.js. The project focuses on structuring an Express application with the MVC pattern (models, controllers, modular routes), custom middleware for logging and validation, and centralized error handling. No frontend is required since all endpoints are tested through Postman.

## Project structure

```
assignment2/
├── app.js                                        # Express app setup, middleware, routes, error handler
├── package.json                                  # project info and dependencies (express)
├── package-lock.json
├── .gitignore
├── data/
│   ├── profiles.json                             # stored portfolio profiles
│   └── skills.json                               # stored portfolio skills
├── models/
│   ├── profileModel.js                           # read/write CRUD functions for profiles
│   └── skillModel.js                             # read/write CRUD functions for skills
├── controllers/
│   ├── profileController.js                      # request handling for /api/profiles
│   └── skillController.js                        # request handling for /api/skills
├── routes/
│   ├── profileRoutes.js                          # express.Router() routes for profiles
│   └── skillRoutes.js                            # express.Router() routes for skills
├── middleware/
│   ├── logger.js                                 # logs method, URL, status code, and response time
│   ├── validateProfile.js                        # checks profile fields on POST and PUT
│   ├── validateSkill.js                          # checks skill fields on POST and PUT
│   ├── notFound.js                               # handles unknown routes with 404
│   └── errorHandler.js                           # centralized error middleware (400 / 404 / 500)
├── postman/
│   └── Personal_Portfolio_API.postman_collection.json
└── screenshots/                                  # terminal and Postman test screenshots
```

## How to run

```bash
git clone https://github.com/mustaf1nx/web.git
cd web/assignment2
npm install
npm start
```

The server starts on `http://localhost:3000`.

## API endpoints

Base URL: `http://localhost:3000`

### Profiles (`/api/profiles`)

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/api/profiles` | Get all profiles | 200 |
| GET | `/api/profiles/:id` | Get one profile by ID | 200 |
| POST | `/api/profiles` | Create a new profile | 201 |
| PUT | `/api/profiles/:id` | Update an existing profile | 200 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 |

Example profile request body:

```json
{
  "name": "Azamat Mustafin",
  "email": "251755@astanait.edu.kz",
  "professionalTitle": "Backend Software Engineer",
  "biography": "Software Engineering student at Astana IT University focused on Node.js, Express.js, and modular REST API architecture.",
  "skills": ["JavaScript", "Node.js", "Express.js"]
}
```

Required fields: `name`, `email`, `professionalTitle`, `biography`. `skills` is optional (defaults to `[]`).

### Skills (`/api/skills`)

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/api/skills` | Get all skills (optional `?profileId=1` filter) | 200 |
| GET | `/api/skills/:id` | Get one skill by ID | 200 |
| POST | `/api/skills` | Create a new skill | 201 |
| PUT | `/api/skills/:id` | Update a skill | 200 |
| DELETE | `/api/skills/:id` | Delete a skill | 200 |

Example skill request body:

```json
{
  "profileId": 1,
  "name": "PostgreSQL",
  "level": "Intermediate",
  "category": "Database"
}
```

Required fields: `name`, `level` (`Beginner`, `Intermediate`, `Advanced`, or `Expert`), `category`. `profileId` is optional.

### Error responses

Errors are returned in JSON format:

400 Bad Request (validation error, invalid ID, or broken JSON):

```json
{
  "success": false,
  "error": {
    "status": 400,
    "message": "Validation failed for profile data.",
    "details": [
      "Field \"email\" must be a valid email address.",
      "Field \"biography\" is required and must be a non-empty string."
    ]
  }
}
```

404 Not Found (missing ID or unknown route):

```json
{
  "success": false,
  "error": {
    "status": 404,
    "message": "Profile with ID 999 was not found."
  }
}
```

500 Internal Server Error (unexpected server error):

```json
{
  "success": false,
  "error": {
    "status": 500,
    "message": "Internal Server Error"
  }
}
```

## Description of each step

### Step 1. Create a Node.js project

Initialized the project with `npm init -y` and installed Express with `npm install express`. Set `"main": "app.js"` and `"start": "node app.js"` in `package.json`.

![Step 1 - Project Initialization](screenshots/step1_project_init.png)

### Step 2. Create an Express server

Created `app.js` on port `3000` with `express.json()` for parsing JSON request bodies. Added the request logger middleware before the routes, mounted the routers, and registered the 404 and error-handling middleware at the end.

![Step 2 - Server Running](screenshots/step2_server_running.png)

### Step 3. MVC architecture

Split the code into separate folders instead of keeping everything inside `app.js`:

- `models/profileModel.js` and `models/skillModel.js` read and write data from `data/profiles.json` and `data/skills.json`.
- `controllers/profileController.js` and `controllers/skillController.js` handle requests, validate `:id` parameters, call model functions, and send JSON responses.
- `routes/profileRoutes.js` and `routes/skillRoutes.js` define the endpoints using `express.Router()`.

### Step 4. Modular routing

Connected `profileRoutes.js` to `/api/profiles` and `skillRoutes.js` to `/api/skills` inside `app.js`. This keeps `app.js` short and only responsible for wiring middleware and routers together.

### Step 5. Profile and skills CRUD testing in Postman

Tested all CRUD endpoints against the running server on `http://localhost:3000`.

#### 5.1 GET `/api/profiles` (200 OK)

![GET All Profiles](screenshots/step5_get_all_profiles.png)

#### 5.2 GET `/api/profiles/:id` (200 OK)

![GET Profile By ID](screenshots/step5_get_profile_by_id.png)

#### 5.3 POST `/api/profiles` (201 Created)

![POST Create Profile](screenshots/step5_post_profile.png)

#### 5.4 PUT `/api/profiles/:id` (200 OK)

![PUT Update Profile](screenshots/step5_put_profile.png)

#### 5.5 DELETE `/api/profiles/:id` (200 OK)

![DELETE Profile](screenshots/step5_delete_profile.png)

#### 5.6 Skills endpoint (`/api/skills`)

![Skills CRUD](screenshots/step5_skills_crud.png)

### Step 6. Middleware and error handling tests

Tested invalid input, missing IDs, and unknown routes to make sure the validation and error middleware return proper JSON and status codes.

#### 6.1 Missing / invalid fields (400 Bad Request)

![400 Validation Error](screenshots/step6_400_validation.png)

#### 6.2 Profile not found (404 Not Found)

![404 Resource Not Found](screenshots/step6_404_not_found.png)

#### 6.3 Unknown route (404 Not Found)

![404 Unknown Route](screenshots/step6_404_unknown_route.png)

## Summary of the work process

I started by setting up the Express project and basic server in `app.js`, then moved the data operations into JSON-backed models (`profileModel.js`, `skillModel.js`) and wrote controllers and separate routers for `/api/profiles` and `/api/skills`. After that, I added middleware for logging requests, validating POST/PUT bodies, catching unknown routes, and handling errors in one place. Finally, I tested all valid and invalid cases in Postman to check the status codes and response format.

## Reflection

Compared to putting all routes into a single file like in Assignment 1, separating the project into models, controllers, routes, and middleware made it much easier to keep track of each part and debug issues. The main thing I had to pay attention to was middleware order in `app.js` (registering `express.json()` before routes, and placing the 404 and error handlers after all routes) as well as handling invalid JSON bodies and non-numeric IDs properly. Next time, I would replace the local JSON files with a real database like PostgreSQL or MongoDB and add automated tests.
