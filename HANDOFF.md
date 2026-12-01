# HANDOFF - COMP3123 Assignment 2 (101555019)

Due: Sun Dec 6, 2026 11:59 PM (no extensions)

## Parts list

### Backend
- [x] Part 0 - Repo setup, copy A1 into backend/, HANDOFF.md, npm install, server starts
- [x] Part 1 - DB name comp3123_assignment2, CORS (env, no wildcard), Helmet CORP for /uploads, backend .env.example
- [x] Part 2 - Employee.profile_picture, Multer upload middleware, static /uploads, Multer errors -> error handler
- [ ] Part 3 - POST/PUT multipart, temp-file cleanup on ownership fail, old file delete on PUT/DELETE, no path traversal
- [ ] Part 4 - GET /api/v1/emp/employees/search (department, position), validated, regex escaped, scoped to user
- [ ] Part 5 - Postman collection updates (search + upload tests) + run against backend

### Frontend
- [ ] Part 6 - Vite React app + deps + folders + .env.example
- [ ] Part 7 - axiosClient, authApi, employeeApi, errorMessage util
- [ ] Part 8 - AuthContext, ProtectedRoute, routes, Navbar, logout with replace
- [ ] Part 9 - Login + Signup pages
- [ ] Part 10 - Employee list page (table, states, delete dialog)
- [ ] Part 11 - Search controls (backend search, debounced, Clear)
- [ ] Part 12 - Add employee page (validation, image picker + preview, FormData)
- [ ] Part 13 - View details + Edit pages (403/404 handling)
- [ ] Part 14 - UX pass (theme, responsive, a11y, snackbars)

### Docker + Docs
- [ ] Part 15 - Dockerfiles, nginx.conf, docker-compose.yml (4 services), compose up --build
- [ ] Part 16 - README.md (prof's sections)
- [ ] Part 17 - Final check, screenshot list, ZIPs

## Rubric tracker (/100)

| Rubric item | Marks | Part(s) | Status |
|---|---|---|---|
| Deploy backend Docker | /5 | 15 | Not started |
| Deploy frontend Docker | /5 | 15 | Not started |
| GitHub commits + README + screenshots | /10 | all, 16, 17 | Not started |
| Signup | /7 | 9 | Not started |
| Login + Logout | /8 | 8, 9 | Not started |
| List employees good design | /10 | 10 | Not started |
| Add employee + validation + picture upload | /10 | 2, 3, 12 | Not started |
| Picture upload backend + frontend | /5 | 2, 3, 12, 13 | In progress (Part 2 middleware done) |
| View + Update with validation | /10 | 13 | Not started |
| Search by dept/position | /10 | 4, 11 | Not started |
| Delete | /5 | 3, 10 | Not started |
| UI/UX material design | /10 | 10-14 | Not started |
| Code organization modules/services | /5 | all | In progress (A1 src/ layout kept) |

## Final checklist

- [ ] Endpoints + exact status codes: signup 201, login 200, list 200, create 201, get 200, put 200, delete ?eid= 204, search 200, /health 200
- [x] DB name is comp3123_assignment2
- [x] CORS from env, no wildcard
- [ ] Helmet allows /uploads images (header done in Part 1, real image check after Part 2)
- [ ] Rate limit works + 429 shown in UI
- [ ] Logging excludes passwords/secrets/tokens
- [ ] Upload: type check, size check, unique name, no path traversal, old file deleted
- [ ] Frontend error messages: 401, 409, 400, expired session, 403, 404, 429, network, bad file
- [ ] Protected routes + logout + back button can't reach protected pages
- [ ] Session survives refresh
- [ ] Token never console.logged
- [ ] Two-user test: A and B can't see/search/open/edit/delete each other's employees (even via URL)
- [ ] docker compose up --build starts 4 services
- [ ] Uploads persisted with volume
- [ ] Postman collection updated
- [ ] README sections complete
- [ ] .env.example in root, backend, frontend
- [ ] No .env / secrets / node_modules / uploads committed
- [ ] Regular commits

---

## Part 0 - Repo setup + copy A1 backend

**Files created / changed**
- `.git/` (git init, nothing committed)
- `.gitignore` (root): node_modules/, .env + .env.* (but keeps .env.example), backend/uploads/* except .gitkeep, logs/*.log, build/, dist/
- `backend/` : copy of A1 (src/, postman_collection/, package.json, package-lock.json, .env.example, .gitignore, Readme.md)
- `backend/uploads/.gitkeep`, `backend/logs/.gitkeep` (new, empty)
- `HANDOFF.md` (this file)

**Commands run + output**
- `git init`: Initialized empty Git repository
- `robocopy ..\101555019_COMP3123_Assignment1 backend /E /XD node_modules .git screenshots /XF .env *.log`: 68 files copied, 4 skipped (.env + 3 log files). Exit code 1 = "files copied OK" for robocopy.
- Checked: no backend/.env, no node_modules, no screenshots/, no .log files copied.
- `npm.cmd install` (in backend/): added 163 packages. npm audit reports 4 vulnerabilities (2 moderate, 2 high). Left alone since it wasn't asked for.
- `node src/server.js` with no .env: exits with "Missing required environment variable: MONGODB_URI" (A1 env check still works).
- Start test with A1's .env preloaded (read from A1 folder, not copied): **failed** with `querySrv ENOTFOUND` for the Atlas cluster host. The A1 Atlas cluster isn't resolving anymore (it might be deleted/paused, or the DNS is blocking it).
- Start test with throwaway env vars just for that process (MONGODB_URI=mongodb://localhost:27017, PORT=5000, dummy JWT_SECRET): **works**. Logs show "MongoDB connected" + "Server started on port 5000". `GET /health` -> 200, database status "connected" (name still comp3123_assignment1, Part 1 changes it).
- `git check-ignore`: backend/node_modules, backend/.env, backend/logs/app.log and backend/uploads/test.png are all ignored.

**How to test**
1. Create `backend/.env` (see manual step below).
2. `cd backend` then `npm.cmd start`
3. Open http://localhost:5000/health and you should get 200 with database "connected".

**After review**
- Deleted `backend/Readme.md` (the root README.md comes in Part 16).
- Created `backend/.env` for local dev (PORT=5000, NODE_ENV, MONGODB_URI=mongodb://localhost:27017, random 96-char JWT_SECRET, JWT_EXPIRES_IN=1h). The secret was generated with node crypto right into the file and never printed. `git check-ignore` confirms it's ignored (backend/.gitignore line 2).
- Committed ("set up a2 repo and copy a1 backend"), added remote origin, branch main, pushed.

**Notes**
- Your A1 Atlas cluster host doesn't resolve. If you want Atlas instead of local Mongo, check the cluster in the Atlas dashboard.
- Something is already on localhost:27017 (local mongod or a Docker container). That's what local dev uses.

---

## Part 1 - DB name, CORS, Helmet, backend .env.example

**Files changed**
- `backend/src/config/db.js`: DB_NAME is now `comp3123_assignment2`
- `backend/src/config/env.js`: CORS_ORIGIN is required now. It can be one url or a comma list. The server exits on start if it's `*` or empty. Exports `corsOrigins`. Default PORT is 5000.
- `backend/src/app.js`: `cors` with origin = CORS_ORIGIN list, methods GET/POST/PUT/DELETE, allowed headers Authorization + Content-Type. Helmet `crossOriginResourcePolicy: { policy: 'cross-origin' }` so the frontend (different port) can load /uploads images. CORS runs before the rate limiter and routes.
- `backend/src/controllers/healthController.js`: service name says Assignment 2
- `backend/.env.example`: PORT, NODE_ENV, MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN, CORS_ORIGIN (placeholders only)
- `backend/package.json` + `package-lock.json`: added `cors` ^2.8.6, renamed package to 101555019_comp3123_assignment2_backend
- `backend/.env` (not committed): added `CORS_ORIGIN=http://localhost:5173,http://localhost:3000` (5173 = vite dev, 3000 = docker frontend)
- Login/signup rate limiters untouched (still on /signup and /login in userRoutes.js)

**Commands run + output**
- `npm.cmd install cors`: added 2 packages
- `CORS_ORIGIN=*` -> "CORS_ORIGIN must be the real frontend url(s), wildcard (*) is not allowed." exit 1. Same for `" , "`.
- `GET /health` -> 200, `"name":"comp3123_assignment2"`, service "Assignment 2"
- Origin http://localhost:5173 -> `Access-Control-Allow-Origin: http://localhost:5173` + `Cross-Origin-Resource-Policy: cross-origin`
- Origin http://localhost:3000 -> ACAO http://localhost:3000
- Origin http://evil.example -> no ACAO header (browser would block it)
- Preflight OPTIONS PUT -> 204, Allow-Methods `GET,POST,PUT,DELETE`, Allow-Headers `Authorization,Content-Type`
- 11 bad logins -> request 11 gets 429 `{"success":false,"status":429,"message":"Too many login attempts. Please try again after 15 minutes."}` (rate limit still works)
- **Problem found:** requests 1-10 returned 500 instead of 401. The error log says `MongoServerError: Command find requires authentication`. Not a code bug. Port 27017 is the `mongodb` container (mongo:8.0.15) from your other docker project (api-gateway/keycloak/booking-service) and it has auth on. The connect works (that's why /health says connected), but any query fails. The client only got the generic "Internal server error" (no stack leaked).

**How to test**
1. `cd backend` then `npm.cmd start`
2. `curl.exe -s http://localhost:5000/health` -> db name comp3123_assignment2
3. `curl.exe -s -D - -o NUL -H "Origin: http://localhost:5173" http://localhost:5000/health` -> see Access-Control-Allow-Origin + Cross-Origin-Resource-Policy
4. Same with `-H "Origin: http://evil.example"` -> no Access-Control-Allow-Origin

**After review - separate dev mongo + re-test**
- Ran `docker run -d --name comp3123-a2-mongo -p 27018:27017 -v comp3123_a2_mongo_dev:/data/db mongo:7` (pulled mongo:7, container started). Your other project's mongo on 27017 wasn't touched.
- `MONGODB_URI=mongodb://localhost:27018` in `backend/.env` and `backend/.env.example`
- Re-test after restart:
  - `GET /health` -> 200, database connected, name comp3123_assignment2
  - bad login -> **401** `Invalid username/email or password` (was 500 before, fixed)
  - signup testuser_a -> **201** User created successfully (password not in the response)
  - same signup again -> 409 Username already exists
  - good login testuser_a -> 200 (only the status code was printed, token not shown)
  - searched logs/app.log for the test password: not found
- Committed Part 1 and pushed.

**Note:** the dev mongo container must be running for local dev (`docker start comp3123-a2-mongo`).

---

## Part 2 - profile_picture field, Multer upload, /uploads static, upload errors

**Files created / changed**
- `backend/src/models/Employee.js`: new `profile_picture` field (String, default null, max 200, holds a path like `/uploads/<file>`). Clients still can't set it in a JSON body, because the validators use `checkExact` so it counts as an unknown field. The server sets it in Part 3.
- `backend/src/middleware/upload.js` (new): Multer disk storage in `backend/uploads`.
  - field name `profile_picture`, single file, optional
  - filename = 32 random hex chars (crypto) + extension picked from the mimetype. The original name is never used.
  - only jpeg/png/webp. Both the mimetype AND the extension must match (e.g. image/jpeg needs .jpg/.jpeg)
  - limits: 2 MB file, 1 file, 20 fields, 10kb per text field
  - exports `UPLOAD_DIR`, `MAX_FILE_SIZE`, `uploadProfilePicture`
- `backend/src/middleware/errorHandler.js`: handles `multer.MulterError`: LIMIT_FILE_SIZE -> 413, LIMIT_UNEXPECTED_FILE -> 400, any other multer error -> 400. A wrong type comes from the fileFilter as an AppError 400. Same JSON shape as A1 (`success, status, message, errors[]`).
- `backend/src/app.js`: `app.use('/uploads', express.static(UPLOAD_DIR, { index: false, dotfiles: 'ignore' }))`. It's outside /api so the API rate limiter doesn't hit images.
- `backend/package.json` + lock: added `multer` ^2.5.0
- Routes aren't using the middleware yet. That's Part 3.

**Commands run + output**
- `npm.cmd install multer`: added 4 packages
- Tested the middleware with a throwaway harness in the scratchpad (real upload.js + real errorHandler, not committed):
  - valid png + text field -> 200, saved as `b672...0452.png`, text field still parsed
  - image/jpeg mimetype with .png ext -> 400 "Profile picture must be a JPEG, PNG or WEBP image"
  - png bytes with .txt ext -> 400
  - text/plain file -> 400
  - image/gif -> 400
  - 3 MB .jpg -> **413** "Profile picture is too large. Max size is 2 MB." (multer removed the partial file, nothing left behind)
  - wrong field name `photo` -> 400 "Unexpected file field..."
  - original filename `../../evil.png` -> saved as random name inside uploads/, nothing written outside
  - no file -> 200 (picture is optional)
- Real server (`npm start`):
  - `GET /uploads/<test png>` -> 200, `Content-Type: image/png`, `Cross-Origin-Resource-Policy: cross-origin`, `X-Content-Type-Options: nosniff`
  - `/uploads/nope.png` -> 404 JSON, `/uploads/.gitkeep` -> 404, `/uploads/` -> 404 (no listing)
  - `/uploads/..%2f.env` and `/uploads/../package.json` -> 404
  - `/health` -> 200
- Deleted the test images afterwards. uploads/ only has `.gitkeep` again.

**How to test**
- Upload through the real API comes in Part 3. For now: start the backend, drop any .png into `backend/uploads/`, open `http://localhost:5000/uploads/<name>.png` in the browser (should show), then delete the file.
- `http://localhost:5000/uploads/.gitkeep` -> 404

**Things you need to do manually**
- Nothing. (The dev mongo container `comp3123-a2-mongo` has to be running when you start the backend.)