# HANDOFF - COMP3123 Assignment 2 (101555019)

Due: Sun Dec 6, 2026 11:59 PM (no extensions)

## Parts list

### Backend
- [x] Part 0 - Repo setup, copy A1 into backend/, HANDOFF.md, npm install, server starts
- [ ] Part 1 - DB name comp3123_assignment2, CORS (env, no wildcard), Helmet CORP for /uploads, backend .env.example
- [ ] Part 2 - Employee.profile_picture, Multer upload middleware, static /uploads, Multer errors -> error handler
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
| Picture upload backend + frontend | /5 | 2, 3, 12, 13 | Not started |
| View + Update with validation | /10 | 13 | Not started |
| Search by dept/position | /10 | 4, 11 | Not started |
| Delete | /5 | 3, 10 | Not started |
| UI/UX material design | /10 | 10-14 | Not started |
| Code organization modules/services | /5 | all | In progress (A1 src/ layout kept) |

## Final checklist

- [ ] Endpoints + exact status codes: signup 201, login 200, list 200, create 201, get 200, put 200, delete ?eid= 204, search 200, /health 200
- [ ] DB name is comp3123_assignment2
- [ ] CORS from env, no wildcard
- [ ] Helmet allows /uploads images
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
