# Assignment 2: Web Application Architecture with Express

## Personal Portfolio Management System with Express.js

**Student Name:** Azamat Mustafin  
**Group:** SE-2510  
**Student ID:** 251755  
**Email:** 251755@astanait.edu.kz

---

## Objective

Develop a backend RESTful API using **Node.js** and **Express.js** for managing personal portfolio information (profiles and skills). The main goal of this assignment is to apply **MVC architecture**, **modular routing** (`express.Router()`), **controllers**, **models**, **custom middleware** (logging and input validation), and **centralized error handling** with structured JSON responses.

---

## Project Structure (MVC Architecture)

```text
assignment2/
├── app.js                                        # Express server setup, middleware registration, route mounting
├── package.json                                  # Project metadata, scripts, and dependencies
├── data/
│   ├── profiles.json                             # JSON data store for portfolio profiles
│   └── skills.json                               # JSON data store for portfolio skills
├── models/
│   ├── profileModel.js                           # Data access & CRUD logic for profiles
│   └── skillModel.js                             # Data access & CRUD logic for skills
├── controllers/
│   ├── profileController.js                      # HTTP request/response handling for profiles
│   └── skillController.js                        # HTTP request/response handling for skills
├── routes/
│   ├── profileRoutes.js                          # Modular routes for /api/profiles
│   └── skillRoutes.js                            # Modular routes for /api/skills
├── middleware/
│   ├── logger.js                                 # Custom request logging middleware
│   ├── validateProfile.js                        # Validation middleware for creating/updating profiles
│   ├── validateSkill.js                          # Validation middleware for creating/updating skills
│   ├── notFound.js                               # 404 handler for unknown routes
│   └── errorHandler.js                           # Centralized error-handling middleware (400 / 404 / 500)
├── postman/
│   └── Personal_Portfolio_API.postman_collection.json  # Ready-to-import Postman collection
└── screenshots/                                  # Folder for Postman & setup screenshots
```

---

## Project Setup & Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm (included with Node.js)
- [Postman](https://www.postman.com/) for testing HTTP endpoints

### Installation & Start
```bash
# 1. Clone the repository
git clone https://github.com/mustaf1nx/web.git
cd web/assignment2

# 2. Install dependencies
npm install

# 3. Start the Express server (port 3000)
npm start
```

The server will run at `http://localhost:3000`.

---

## API Endpoint Documentation

### Base URL
`http://localhost:3000`

### Profile Endpoints (`/api/profiles`)

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/profiles` | Retrieve all profiles | `200 OK` |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile by ID | `200 OK` |
| `POST` | `/api/profiles` | Create a new profile | `201 Created` |
| `PUT` | `/api/profiles/:id` | Update an existing profile | `200 OK` |
| `DELETE` | `/api/profiles/:id` | Delete a profile | `200 OK` |

#### Profile JSON Schema
```json
{
  "name": "Azamat Mustafin",
  "email": "251755@astanait.edu.kz",
  "professionalTitle": "Backend Software Engineer",
  "biography": "Software Engineering student at Astana IT University focused on Node.js, Express.js, and modular REST API architecture.",
  "skills": ["JavaScript", "Node.js", "Express.js"]
}
```
> `name`, `email`, `professionalTitle`, and `biography` are required. `skills` is optional (defaults to `[]`).

---

### Skills Endpoints (`/api/skills`)

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/skills` | Retrieve all skills (supports optional `?profileId=1`) | `200 OK` |
| `GET` | `/api/skills/:id` | Retrieve a specific skill by ID | `200 OK` |
| `POST` | `/api/skills` | Create a new skill | `201 Created` |
| `PUT` | `/api/skills/:id` | Update an existing skill | `200 OK` |
| `DELETE` | `/api/skills/:id` | Delete a skill | `200 OK` |

#### Skill JSON Schema
```json
{
  "profileId": 1,
  "name": "PostgreSQL",
  "level": "Intermediate",
  "category": "Database"
}
```
> `name`, `level` (`Beginner`, `Intermediate`, `Advanced`, or `Expert`), and `category` are required. `profileId` is optional.

---

### Error Responses

All errors return a consistent JSON structure:

- **400 Bad Request** (validation errors, invalid ID, or malformed JSON):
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

- **404 Not Found** (nonexistent resource or unknown route):
```json
{
  "success": false,
  "error": {
    "status": 404,
    "message": "Profile with ID 999 was not found."
  }
}
```

- **500 Internal Server Error** (unexpected server error):
```json
{
  "success": false,
  "error": {
    "status": 500,
    "message": "Internal Server Error"
  }
}
```

---

## Step-by-Step Implementation & Testing Report

### Step 1: Project Initialization and Express Installation
Initialized the Node.js project using `npm init -y` and installed Express using `npm install express`. Configured `package.json` with `"main": "app.js"` and `"start": "node app.js"`.

![Step 1 - Project Initialization](screenshots/step1_project_init.png)

### Step 2: Express Server Configuration
Created `app.js` listening on port `3000`, configured `express.json()` for parsing JSON request payloads, added custom request logging middleware, mounted modular routers, and attached centralized error handling.

![Step 2 - Server Running](screenshots/step2_server_running.png)

### Step 3: MVC Architecture Implementation
Separated concerns cleanly across:
- **Models** (`models/profileModel.js`, `models/skillModel.js`) for reading and writing JSON data files (`data/profiles.json`, `data/skills.json`).
- **Controllers** (`controllers/profileController.js`, `controllers/skillController.js`) for processing requests, validating route parameters, and sending structured HTTP responses.
- **Routes** (`routes/profileRoutes.js`, `routes/skillRoutes.js`) using `express.Router()` to map HTTP methods and paths to middleware and controller functions.

### Step 4: Modular Routing
Mounted `routes/profileRoutes.js` at `/api/profiles` and `routes/skillRoutes.js` at `/api/skills` inside `app.js`, keeping `app.js` clean and focused only on application configuration.

### Step 5: Profile & Skills CRUD Operations (Postman Testing)

#### 5.1 GET `/api/profiles` — Retrieve All Profiles (200 OK)
![GET All Profiles](screenshots/step5_get_all_profiles.png)

#### 5.2 GET `/api/profiles/:id` — Retrieve Specific Profile (200 OK)
![GET Profile By ID](screenshots/step5_get_profile_by_id.png)

#### 5.3 POST `/api/profiles` — Create New Profile (201 Created)
![POST Create Profile](screenshots/step5_post_profile.png)

#### 5.4 PUT `/api/profiles/:id` — Update Existing Profile (200 OK)
![PUT Update Profile](screenshots/step5_put_profile.png)

#### 5.5 DELETE `/api/profiles/:id` — Delete Profile (200 OK)
![DELETE Profile](screenshots/step5_delete_profile.png)

#### 5.6 Skills CRUD Endpoints (`/api/skills`)
![Skills CRUD](screenshots/step5_skills_crud.png)

### Step 6: Middleware & Error Handling (Postman Testing)

#### 6.1 Validation Error — Missing / Invalid Fields (400 Bad Request)
![400 Validation Error](screenshots/step6_400_validation.png)

#### 6.2 Nonexistent Resource — Profile Not Found (404 Not Found)
![404 Resource Not Found](screenshots/step6_404_not_found.png)

#### 6.3 Unknown Route (404 Not Found)
![404 Unknown Route](screenshots/step6_404_unknown_route.png)

---

## Summary & Reflection

In this assignment, I designed and built a modular backend API for a Personal Portfolio Management System using Node.js and Express.js. By following the MVC architectural pattern, data persistence (Models), business/request logic (Controllers), and endpoint definitions (Routes) were cleanly separated, making the codebase maintainable and easy to extend.

Implementing dedicated middleware for request logging, input validation (`validateProfile` and `validateSkill`), 404 route handling, and centralized error handling ensured that both valid and invalid requests return predictable, well-structured JSON responses with accurate HTTP status codes (`200`, `201`, `400`, `404`, `500`). Testing every endpoint—including edge cases such as malformed JSON, missing fields, and nonexistent IDs—verified the reliability of the API.
