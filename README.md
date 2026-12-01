# COMP 3123 – Assignment 2: Employee Management App (MERN)

**Student:** Zuheb Mohamud — **Student ID:** 101555019

## 1. Project

**Purpose:** A full-stack Employee Management App. Users sign up, log in, and manage **only their own** employees: list, add (with a profile picture), view, update, delete, and search by department or position. The backend is my Assignment 1 REST API with new features (picture upload, search, CORS). The frontend is a React app built with Vite and Material UI. Everything runs with Docker Compose.

**Technologies**

| Part | Tech |
|---|---|
| Frontend | React 19, Vite 8, React Router 7, Material UI 9 (+ icons, emotion), TanStack React Query 5, Axios |
| Backend | Node.js, Express 4, Mongoose 8, JWT (`jsonwebtoken`), `bcryptjs`, `express-validator` 7, `multer` (uploads), `helmet`, `cors`, `express-rate-limit`, `winston` |
| Database | MongoDB 7 (database `comp3123_assignment2`) |
| DevOps | Docker, Docker Compose, nginx (serves the built frontend), mongo-express |
| Testing | Postman collection (`backend/postman_collection/`) |

**Architecture**

```
          Browser (http://localhost:3000)
                     |
                     |  React app (built by Vite, served by nginx)
                     |  Axios -> http://localhost:5000  (Authorization: Bearer <jwt>)
                     v
 +-------------------+--------------------+
 |  frontend container  (nginx :80 -> 3000)|
 +----------------------------------------+
                     |
       JSON / multipart requests (CORS: only http://localhost:3000)
                     v
 +----------------------------------------+        +-----------------------------+
 |  backend container  (Express :5000)     |------->|  uploads_data volume         |
 |  /api/v1/user  /api/v1/emp  /uploads    |        |  (profile pictures)          |
 |  /health                                |        +-----------------------------+
 +----------------------------------------+
                     |
                     |  mongodb://mongo:27017/comp3123_assignment2  (docker network only)
                     v
 +----------------------------------------+        +-----------------------------+
 |  mongo container  (NOT exposed to host) |<-------|  mongo-express :8081 (login) |
 |  mongo_data volume                      |        +-----------------------------+
 +----------------------------------------+
```

The browser talks to the backend through `http://localhost:5000` (the host port). The backend talks to MongoDB through the docker service name `mongo`. MongoDB has no port open on the host.

**Project structure**

```
101555019_comp3123_assignment2_reactjs/
  docker-compose.yml        # 4 services: mongo, mongo-express, backend, frontend
  .env.example              # root env for docker compose (copy to .env)
  README.md
  backend/
    Dockerfile, .dockerignore, .env.example
    package.json
    src/
      server.js             # connects to MongoDB then starts Express
      app.js                # helmet, cors, logging, json, /uploads, routes, errors
      config/               # env.js (checks env vars), db.js, uploads.js
      models/               # User, Employee (with profile_picture)
      controllers/          # user, employee (incl. search), health
      routes/               # /api/v1/user, /api/v1/emp, /health
      middleware/           # auth (JWT), upload (multer), validate, rate limiters, request logger, error handler, 404
      services/             # employeeService (ownership + search), fileService (safe file delete), tokenService
      validators/           # express-validator rules (user, employee, search)
      utils/                # logger (winston), AppError, asyncHandler, escapeRegex
    uploads/                # pictures (only .gitkeep is committed)
    logs/                   # log files (git-ignored)
    postman_collection/     # Postman collection (v3 YAML) + test-files/
  frontend/
    Dockerfile, .dockerignore, nginx.conf, .env.example
    package.json, vite.config.js, index.html
    src/
      main.jsx              # providers: React Query, Router, Auth, MUI theme
      App.jsx               # routes
      theme.js              # MUI theme
      api/                  # axiosClient, authApi, employeeApi, useEmployeeQuery
      components/           # Navbar, ProtectedRoute, PublicOnlyRoute, EmployeeTable, EmployeeForm,
                            # ImagePicker, EmployeeAvatar, SearchBar, ConfirmDialog, PageError
      context/              # authContext, AuthProvider, useAuth
      pages/                # Login, Signup, EmployeeList, AddEmployee, EmployeeDetails, EditEmployee, NotFound
      utils/                # session, errorMessage, authValidation, employeeValidation, format, useDebounce
```

## 2. Installation & Running

### Clone

```bash
git clone https://github.com/zuheb123-lgtm/101555019_comp3123_assignment2_reactjs.git
cd 101555019_comp3123_assignment2_reactjs
```

### Environment variables

Copy the example and put your own values in (see [Configuration](#3-configuration)):

```bash
cp .env.example .env            # Windows PowerShell: Copy-Item .env.example .env
```

### Run with Docker (recommended)

```bash
docker compose up --build
```

This builds the backend and frontend images and starts 4 containers. Mongo starts first, then the backend waits for it to be healthy, then the frontend waits for the backend.

| What | URL |
|---|---|
| **App** | **http://localhost:3000** |
| API health check | http://localhost:5000/health |
| Mongo Express | http://localhost:8081 (login = `MONGO_EXPRESS_USERNAME` / `MONGO_EXPRESS_PASSWORD` from `.env`) |

- `docker compose down` stops everything and **keeps** the data (database + pictures are in named volumes).
- `docker compose down -v` also deletes the volumes (empty database, no pictures).

### Run locally without Docker

You need Node.js 20+ and a MongoDB you can reach (for example `docker run -d --name comp3123-a2-mongo -p 27018:27017 mongo:7`).

**Backend**

```bash
cd backend
cp .env.example .env            # set MONGODB_URI, JWT_SECRET, CORS_ORIGIN
npm install
npm run dev                     # or: npm start
```

You should see `MongoDB connected` and `Server started on port 5000`.

**Frontend** (new terminal)

```bash
cd frontend
cp .env.example .env            # VITE_API_URL=http://localhost:5000
npm install
npm run dev
```

Open **http://localhost:5173**. (`CORS_ORIGIN` in `backend/.env` has to include `http://localhost:5173`.)

### Run the API tests (Postman)

The collection is in `backend/postman_collection/101555019_COMP3123_Assignment2` (Postman v3 YAML, filesystem mode). It has the A1 requests (signup/login, CRUD, two-user ownership, JWT security) plus the A2 **Search** and **Upload** folders. Every A2 request has `pm.test` checks.

1. Start the backend (Docker or local). Both use `http://localhost:5000`.
2. Start from an **empty database**, because the collection creates fixed users (`usera`, `userb`):
   - Docker: `docker compose exec mongo mongosh comp3123_assignment2 --eval "db.dropDatabase()"`
3. Run it:
   - **Postman app:** open the collection folder and run it in order. Login saves the tokens into `{{tokenA}}` / `{{tokenB}}`, and create requests save the employee ids. If an upload request can't find its file, pick it again from `backend/postman_collection/test-files/`.
   - **Postman CLI:** `cd backend/postman_collection` then `postman collection run 101555019_COMP3123_Assignment2` (file paths are relative to this folder)
4. Restart the backend between full runs (the signup/login rate limit is 10 per 15 minutes).

## 3. Configuration

No real secrets are committed. Only the three `.env.example` files are in git.

**Root `.env`** (used by `docker compose`)

| Variable | Description |
|---|---|
| `JWT_SECRET` | Long random string used to sign JWTs |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `1h` |
| `MONGO_EXPRESS_USERNAME` | Login for mongo-express |
| `MONGO_EXPRESS_PASSWORD` | Password for mongo-express |

In Docker, `docker-compose.yml` sets these for the backend: `PORT=5000`, `NODE_ENV=production`, `MONGODB_URI=mongodb://mongo:27017/comp3123_assignment2`, `CORS_ORIGIN=http://localhost:3000`.

**`backend/.env`** (local run)

| Variable | Description | Example |
|---|---|---|
| `PORT` | API port | `5000` |
| `NODE_ENV` | `development` or `production` | `development` |
| `MONGODB_URI` | MongoDB connection string (the db name is always `comp3123_assignment2`, set in `config/db.js`) | `mongodb://localhost:27018` |
| `JWT_SECRET` | Secret for signing tokens (**required**) | long random string |
| `JWT_EXPIRES_IN` | Token lifetime | `1h` |
| `CORS_ORIGIN` | Allowed frontend url(s), comma separated. **`*` is rejected** and the server won't start | `http://localhost:5173,http://localhost:3000` |

The server stops on startup if `MONGODB_URI`, `JWT_SECRET` or `CORS_ORIGIN` is missing.

**`frontend/.env`**

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend url **as the browser sees it**, e.g. `http://localhost:5000` (not the docker service name `backend`, because the code runs in the browser). Vite puts it into the build, so in Docker it's passed as a build arg. |

## 4. API

Base url: `http://localhost:5000`. All `/api/v1/emp` routes need `Authorization: Bearer <jwt>`.

| Method | Endpoint | Auth | Success | Purpose |
|---|---|---|---|---|
| POST | `/api/v1/user/signup` | No | **201** | Register (`username`, `email`, `password`) |
| POST | `/api/v1/user/login` | No | **200** | Log in with `username` **or** `email` + `password`, returns a JWT |
| GET | `/api/v1/emp/employees` | JWT | **200** | List my employees |
| GET | `/api/v1/emp/employees/search?department=&position=` | JWT | **200** | Search my employees (see below) |
| POST | `/api/v1/emp/employees` | JWT | **201** | Create an employee (JSON or `multipart/form-data` with optional `profile_picture`) |
| GET | `/api/v1/emp/employees/{eid}` | JWT | **200** | Get one of my employees |
| PUT | `/api/v1/emp/employees/{eid}` | JWT | **200** | Update one of my employees (JSON or multipart, new picture optional) |
| DELETE | `/api/v1/emp/employees?eid={eid}` | JWT | **204** | Delete one of my employees (and its picture) |
| GET | `/uploads/{file}` | No | **200** | The picture file (path comes from `profile_picture`) |
| GET | `/health` | No | **200** | Health check (503 if the DB is down) |

**Employee fields:** `first_name`, `last_name` (max 50), `email` (valid, unique per user), `position`, `department` (max 100), `salary` (> 0, max 10,000,000), `date_of_joining` (`YYYY-MM-DD`, not in the future), `profile_picture` (set by the server, e.g. `/uploads/3f9a...c1.png`, or `null`). Responses also include `_id`, `user`, `created_at`, `updated_at`.

### Search

`GET /api/v1/emp/employees/search?department=eng&position=dev`

- At least one of `department` / `position` is required. Each must be a single string, max 100 chars. Unknown params -> 400.
- Partial, case-insensitive match. Special regex characters are escaped, so `.*` is plain text.
- Always limited to the logged-in user's employees.
- Nothing matches -> **200** with `"employees": []`.

```json
{ "success": true, "count": 1, "employees": [ { "_id": "...", "first_name": "Alice", "department": "Engineering", "position": "Software Developer", "profile_picture": "/uploads/6c30...ef5.png", "...": "..." } ] }
```

### Picture upload

Send `multipart/form-data` to POST or PUT `/api/v1/emp/employees` with the normal text fields plus a file field called **`profile_picture`** (optional).

- Only JPEG, PNG or WEBP. Both the mimetype and the file extension are checked. Max **2 MB**.
- Saved in `backend/uploads` with a **random name** (32 hex chars), never the original name.
- PUT with a new picture -> the old file is deleted. DELETE employee -> its picture is deleted.
- If the request fails after the file was saved (validation 400, 403, 404, 409...), the new file is deleted, so no orphan files are left.
- Wrong type -> **400**, too big -> **413**.

### Errors

Every error uses the same JSON shape:

```json
{ "success": false, "status": 400, "message": "Validation failed",
  "errors": [ { "field": "email", "message": "Email must be a valid email address" } ] }
```

| Code | When |
|---|---|
| 400 | Validation failed, invalid id, bad search params, wrong picture type, malformed JSON |
| 401 | Missing / invalid / expired token, or wrong login |
| 403 | The employee belongs to another user |
| 404 | Employee or route not found |
| 409 | Username or email already exists (employee email is unique per user) |
| 413 | Picture over 2 MB (or JSON body over 10 kb) |
| 429 | Rate limit hit |
| 500 | Unexpected server error (no details sent to the client) |

## 5. Authentication & Authorization

**Authentication**

- **Signup:** input is validated, duplicate username/email -> 409, the password is hashed with **bcrypt (10 salt rounds)**, and it's never returned.
- **Login:** `username` or `email` + `password`, compared with the hash. Success -> a **JWT** signed with `JWT_SECRET` (payload = user id + username, expires after `JWT_EXPIRES_IN`, 1h). Wrong login -> 401.
- **Protected routes:** every `/api/v1/emp` route runs the auth middleware. It checks `Authorization: Bearer <token>`, verifies the signature + expiry, and checks the user still exists. Missing / invalid / expired -> **401**.

**Authorization (ownership)**

- Each employee has a `user` field (the owner). The owner always comes from the **verified token**, never from the body or the url.
- Every query uses both the id and the owner, e.g. `Employee.findOne({ _id: eid, user: req.user.id })`. Search and list are also filtered by `user`.
- Another user's employee -> **403**. Doesn't exist -> **404**.
- **Two-user test:** user A and user B can't see, search, open, edit or delete each other's employees, even by typing the id in the url. The Postman collection and the frontend ("Access denied" page) both show this.

**Frontend side**

- The token + user are saved in `localStorage`, so a refresh keeps you logged in.
- `ProtectedRoute` sends logged-out users to `/login`. Logged-in users on `/login` or `/signup` go to `/employees`.
- Logout clears localStorage + the React Query cache and uses `replace` navigation, so the back button can't open protected pages.
- Any 401 from the API (e.g. expired token) clears the session and sends you to `/login?expired=1`, which shows "Your session has expired".

## 6. Security

- **Passwords:** bcrypt hashed, `select: false` on the model, removed from every JSON response.
- **JWT:** signed with a secret from env, 1 hour expiry, sent only in the `Authorization` header.
- **Helmet:** security headers (CSP, HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options`, no `X-Powered-By`). `Cross-Origin-Resource-Policy` is set to `cross-origin` so the React app (different port) can show pictures from `/uploads`.
- **CORS:** only the url(s) in `CORS_ORIGIN` (no wildcard). Methods GET/POST/PUT/DELETE, headers `Authorization` + `Content-Type`.
- **Rate limiting:** login 10 / 15 min, signup 10 / 15 min, all `/api` 200 / 15 min per IP -> **429**. The frontend shows the message.
- **Input validation:** `express-validator` on every route (types, lengths, email, positive salary, real date not in the future, valid ObjectId, unknown fields rejected). JSON body limit 10 kb. The frontend has the same rules for faster feedback.
- **Search:** regex characters escaped, query params must be plain strings (so `department[$ne]=x` style NoSQL injection gets a 400), and always scoped to the user.
- **Uploads:** type check (mimetype + extension), 2 MB limit, random file names, deletes only names that match our random pattern and stay inside `uploads/` (**no path traversal**), old files deleted, failed requests clean up their file.
- **Errors:** one central error handler. Clients never get stack traces. The frontend turns errors into friendly messages and never shows raw error objects.
- **Secrets:** only in `.env` files (git-ignored). Nothing secret in the code, Dockerfiles or docker-compose.yml.
- **Docker:** the backend runs as the non-root `node` user, MongoDB isn't published to the host, mongo-express needs a login.

## 7. Frontend

**Routes**

| Route | Access | Page |
|---|---|---|
| `/login` | logged out only | Login (username or email + password) |
| `/signup` | logged out only | Sign up |
| `/employees` | protected | Employee list + search + delete |
| `/employees/add` | protected | Add employee (with picture) |
| `/employees/:id` | protected | Employee details |
| `/employees/:id/edit` | protected | Edit employee (replace picture) |
| `/` | | redirects to `/employees` |
| `*` | | 404 Not Found page |

**Main components**

- `Navbar`: "Employee Management App". Shows Login/Sign Up, or Employees + "Hi, user" + Logout.
- `ProtectedRoute` / `PublicOnlyRoute`: route guards.
- `EmployeeTable`: MUI table (picture, name + email, position, department, salary, date joined, View/Update/Delete). Columns hide on small screens.
- `SearchBar`: department + position boxes (debounced 400 ms, calls the backend search API) + Clear.
- `EmployeeForm` + `ImagePicker`: shared add/edit form with client validation, picture preview, type/size check, FormData submit.
- `EmployeeAvatar`: picture or initials. `ConfirmDialog`: delete confirmation. `PageError`: friendly 403 / 404 / network error page.
- Loading, empty ("No employees yet"), no-results and error states, plus success/error snackbars.

**Session:** `AuthProvider` (React context) holds `token` + `user`, saved in localStorage (`utils/session.js`). `useAuth()` gives `login()` / `logout()`.

**Axios config (`src/api/axiosClient.js`)**

- One shared instance with `baseURL = import.meta.env.VITE_API_URL` and a 15 s timeout.
- Request interceptor: adds `Authorization: Bearer <token>`.
- Response interceptor: on **401** (except the login request itself) it clears the session and goes to `/login?expired=1` with `replace`.
- `utils/errorMessage.js` turns errors into friendly messages (400 with the validation messages, 401, 403, 404, 409, 413, 429, 5xx, network down).
- Server data is loaded with **React Query** (cache cleared on logout so the next user never sees old data).

**Vite note:** `VITE_` variables are put into the JavaScript **at build time**. That's why the Docker build gets `VITE_API_URL` as a build arg, and why it has to be a url the browser can reach (`http://localhost:5000`), not `http://backend:5000`. Changing it means rebuilding the frontend image. In Docker the built files are served by nginx, with a fallback to `index.html` so refreshing a page like `/employees/123` works.

## 8. Logging & Health Check

**Logging (winston)**

- `backend/logs/app.log` (everything) and `backend/logs/error.log` (errors only), plus the console. Log files are git-ignored. In Docker, `docker compose logs backend` shows them.
- Logged: every request (time, method, path, status, duration, IP, user id), server start, DB connect, login success/fail, auth failures (missing/invalid/expired token), validation failures (field names only), blocked cross-user access, rate limit hits, employee created/updated/deleted, searches (which filters were used + result count, not the text), uploaded file deletes, server errors.
- **Never logged:** passwords, hashes, JWTs, the Authorization header, `JWT_SECRET`, the Mongo URI, request bodies.

**Health check**

`GET http://localhost:5000/health`

```json
{
  "status": "ok",
  "service": "COMP3123 Assignment 2 - Employee Management API",
  "uptime_seconds": 21,
  "timestamp": "2026-12-01T06:27:45.071Z",
  "database": { "status": "connected", "name": "comp3123_assignment2" }
}
```

Returns **503** (`"status": "degraded"`) if the DB isn't connected. Docker uses it as the backend `HEALTHCHECK`, and the frontend container only starts once the backend is healthy.

## 9. Known Limitations

- The JWT is stored in `localStorage`, so an XSS bug could read it (httpOnly cookies would be safer). There's no refresh token, so you get logged out after 1 hour.
- Rate limits are kept in memory. They reset when the backend restarts and won't be shared if there are several backend instances.
- Picture type is checked by mimetype + extension, not by reading the file's bytes. Pictures under `/uploads` are public to anyone who has the (random) url.
- No pagination or sorting options on the list. Search is "contains" on department/position only.
- `VITE_API_URL` is baked in at build time, so the frontend image has to be rebuilt for a different backend url.
- In Docker, `CORS_ORIGIN` is only `http://localhost:3000`, and the backend log files live inside the container (not in a volume), so they're lost when it's recreated.
- The Postman collection expects an empty database (it creates fixed users), and it can hit the signup/login rate limit if it's run many times in 15 minutes.
- mongo-express is for development only and shouldn't be exposed in production.
- The images use `node:20-alpine` to match the course's Docker reference. Node 20 reached end-of-life in April 2026.

## 10. Sample Test Credentials

Fake test users only (the Postman collection creates them):

| User | Username | Email | Password |
|---|---|---|---|
| A | `usera` | `usera@test.com` | `Password123` |
| B | `userb` | `userb@test.com` | `Password123` |
