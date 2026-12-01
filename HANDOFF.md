# HANDOFF - COMP3123 Assignment 2 (101555019)

Due: Sun Dec 6, 2026 11:59 PM (no extensions)

## Parts list

### Backend
- [x] Part 0 - Repo setup, copy A1 into backend/, HANDOFF.md, npm install, server starts
- [x] Part 1 - DB name comp3123_assignment2, CORS (env, no wildcard), Helmet CORP for /uploads, backend .env.example
- [x] Part 2 - Employee.profile_picture, Multer upload middleware, static /uploads, Multer errors -> error handler
- [x] Part 3 - POST/PUT multipart, temp-file cleanup on ownership fail, old file delete on PUT/DELETE, no path traversal
- [x] Part 4 - GET /api/v1/emp/employees/search (department, position), validated, regex escaped, scoped to user
- [x] Part 5 - Postman collection updates (search + upload tests) + run against backend

### Frontend
- [x] Part 6 - Vite React app + deps + folders + .env.example
- [x] Part 7 - axiosClient, authApi, employeeApi, errorMessage util
- [x] Part 8 - AuthContext, ProtectedRoute, routes, Navbar, logout with replace
- [x] Part 9 - Login + Signup pages
- [x] Part 10 - Employee list page (table, states, delete dialog)
- [x] Part 11 - Search controls (backend search, debounced, Clear)
- [x] Part 12 - Add employee page (validation, image picker + preview, FormData)
- [x] Part 13 - View details + Edit pages (403/404 handling)
- [x] Part 14 - UX pass (theme, responsive, a11y, snackbars)

### Docker + Docs
- [x] Part 15 - Dockerfiles, nginx.conf, docker-compose.yml (4 services), compose up --build
- [x] Part 16 - README.md (prof's sections)
- [ ] Part 17 - Final check, screenshot list, ZIPs

## Rubric tracker (/100)

| Rubric item | Marks | Part(s) | Status |
|---|---|---|---|
| Deploy backend Docker | /5 | 15 | Done (Part 15) |
| Deploy frontend Docker | /5 | 15 | Done (Part 15) |
| GitHub commits + README + screenshots | /10 | all, 16, 17 | Commits + README done, screenshots in Part 17 |
| Signup | /7 | 9 | Done (Part 9) |
| Login + Logout | /8 | 8, 9 | Done (Parts 8-9) |
| List employees good design | /10 | 10 | Done (Part 10) |
| Add employee + validation + picture upload | /10 | 2, 3, 12 | Done (Parts 2, 3, 12) |
| Picture upload backend + frontend | /5 | 2, 3, 12, 13 | Done (Parts 2, 3, 12, 13) |
| View + Update with validation | /10 | 13 | Done (Part 13) |
| Search by dept/position | /10 | 4, 11 | Done (Parts 4 + 11) |
| Delete | /5 | 3, 10 | Done (Parts 3 + 10) |
| UI/UX material design | /10 | 10-14 | Done (Parts 9-14) |
| Code organization modules/services | /5 | all | In progress (A1 src/ layout kept) |

## Final checklist

- [ ] Endpoints + exact status codes: signup 201, login 200, list 200, create 201, get 200, put 200, delete ?eid= 204, search 200, /health 200
- [x] DB name is comp3123_assignment2
- [x] CORS from env, no wildcard
- [x] Helmet allows /uploads images (thumbnails load cross-origin, Parts 10-15)
- [x] Rate limit works + 429 shown in UI
- [x] Logging excludes passwords/secrets/tokens
- [x] Upload: type check, size check, unique name, no path traversal, old file deleted
- [x] Frontend error messages: 401, 409, 400, expired session, 403, 404, 429, network, bad file
- [x] Protected routes + logout + back button can't reach protected pages
- [x] Session survives refresh
- [x] Token never console.logged
- [x] Two-user test: A and B can't see/search/open/edit/delete each other's employees (even via URL)
- [x] docker compose up --build starts 4 services
- [x] Uploads persisted with volume
- [x] Postman collection updated
- [x] README sections complete
- [x] .env.example in root, backend, frontend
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
---

## Part 3 - multipart POST/PUT, picture cleanup, delete files

**Files created / changed**
- `backend/src/config/uploads.js` (new): `UPLOAD_DIR` + `MAX_FILE_SIZE` moved here (so upload.js and fileService.js don't require each other in a loop)
- `backend/src/services/fileService.js` (new):
  - `toPicturePath(filename)` -> `/uploads/<file>`
  - `deleteUploadedFile(filename)`: only deletes names matching `^[a-f0-9]{32}\.(jpg|png|webp)$` (our random names) AND checks the resolved path's folder is exactly uploads/. ENOENT is ignored, other errors get logged, it never throws.
  - `deletePictureByPath('/uploads/<file>')`: same, for the db value
- `backend/src/middleware/upload.js`: uses config/uploads. After multer saves a file it adds a backup hook on `finish`/`close`: if the response was an error or the client dropped, delete the file.
- `backend/src/middleware/errorHandler.js`: now async. If `req.file` exists, it **deletes the uploaded file before sending the error reply**. That covers validation 400, invalid id 400, 403, 404, 409, 500.
- `backend/src/routes/employeeRoutes.js`: `uploadProfilePicture` runs before the validators on POST and PUT (so multipart text fields are in req.body when validating). JWT auth still runs first, so with no token nothing gets saved.
- `backend/src/services/employeeService.js`:
  - create: `profile_picture` = `/uploads/<random>` or null
  - update: ownership check first (`getOwnedEmployee`, still `{_id, user}`). The new pic is saved to the db first, and only after that does the old file get deleted. If save fails, the old pic stays.
  - delete: `deleteOne({_id, user})`, then delete the pic file
- `backend/src/controllers/employeeController.js`: passes `req.file` to the service. PUT with only a new pic (no fields) is allowed. PUT with nothing still gives 400.
- JSON requests (no multipart) still work like A1.

**Problem hit + fix**
- First version only cleaned up in the `finish` hook (after the response). All status codes were right, but the test saw the orphan file for a few ms before it got deleted (8 "no orphan" checks failed, though the file count was back to 0 at the end). Fixed by deleting in the error handler BEFORE replying. The hook stays as a backup for dropped connections.

**Commands run + output**
- Scratchpad test script (`part3_test.js`, not committed) against the running backend, 2 fresh users A and B. Tokens are kept in memory, never printed. **35 passed, 0 failed**:
  - POST json no pic 201 (pic null) / multipart + pic 201 (`/uploads/<32hex>.png`, file on disk, URL serves image/png) / multipart no pic 201
  - POST pic + invalid email 400, + missing fields 400, + bad salary 400, + duplicate email 409: no orphan file each time
  - POST `profile_picture` sent as a text field -> 400 unknown field (can't fake the path)
  - POST wrong type 400, too large 413, no JWT 401: no file left
  - PUT new pic + field 200: old file deleted, new file exists
  - PUT by B on A's employee with pic -> 403, no orphan, A's employee + pic unchanged
  - PUT unknown id 404, invalid id 400, bad salary 400: no orphan, old pic kept
  - PUT only pic 200 / multipart fields only 200 (pic kept) / JSON 200 / nothing 400
  - GET list A 200 (profile_picture on every item), list B 200 with 0 of A's, GET single 200 with profile_picture
  - DELETE by B 403 (A's file still there), DELETE by A 204 (file gone)
  - uploads/ back to the same file count at the end
- Server log: 0 responses with 5xx, stderr empty
- Path traversal check (direct call to fileService): `/uploads/../package.json`, `/uploads/..\.env`, `../package.json`, `/etc/passwd`, `/uploads/abc.png`, `/uploads/<32hex>.png/../../package.json`, `../package.json`, `..\.env`, `package.json` -> all **skipped**. package.json and .env still exist.
- uploads/ only has `.gitkeep` after testing.

**How to test (Postman, until Part 5 adds the requests)**
1. Login as a user, copy the token.
2. POST `http://localhost:5000/api/v1/emp/employees`, Body -> form-data: first_name, last_name, email, position, salary, date_of_joining (YYYY-MM-DD), department + `profile_picture` (type File) -> 201 with `profile_picture: "/uploads/..."`
3. Open `http://localhost:5000<profile_picture>` in the browser -> image shows
4. PUT `/api/v1/emp/employees/<id>` form-data with a new picture -> the old file disappears from backend/uploads
5. Send the same create with a bad email + a picture -> 400, and no new file in backend/uploads
6. DELETE `/api/v1/emp/employees?eid=<id>` -> 204, the file is gone

**Things you need to do manually**
- Nothing. Note: the dev db has some test users from my runs (`testuser_a`, `p3_a_*`, `p3_b_*`, all fake, no employees left). Drop the db anytime if you want it clean.
---

## Part 4 - search endpoint

**Files created / changed**
- `backend/src/utils/escapeRegex.js` (new): escapes `. * + ? ^ $ { } ( ) | [ ] \` so the search text is matched as plain text
- `backend/src/validators/employeeValidators.js`: new `searchEmployeeRules`
  - at least one of department / position (blank or spaces only counts as missing)
  - each one: optional, must be a single string (so `?department=a&department=b` and `department[$ne]=x` are rejected), trimmed, not empty, max 100 chars (same as the model)
  - `checkExact` so unknown query params -> 400
- `backend/src/services/employeeService.js`: `searchEmployees(userId, {department, position})`. Filter always starts with `{ user: userId }`, then adds `{ $regex: escaped, $options: 'i' }` for each given field (partial + case-insensitive, both = AND). Sorted newest first like the list.
- `backend/src/controllers/employeeController.js`: `searchEmployees`. Uses `matchedData` (only validated/trimmed values), returns 200 `{ success, count, employees }`, the same shape as the list. No match -> `count: 0, employees: []`. The log only says which filters were used + the result count, not the typed text.
- `backend/src/routes/employeeRoutes.js`: `GET /employees/search` is defined **before** `/employees/:eid`. Still behind JWT auth.

**Endpoint**
`GET /api/v1/emp/employees/search?department=<text>&position=<text>` (one or both) -> 200

**Commands run + output**
- Scratchpad test script (`part4_test.js`, not committed), users A + B, A has IT/Developer, IT Support/Senior Developer, Human Resources/HR Manager, R&D (East)/Researcher, B has IT/Developer. **25 passed, 0 failed**, 0 server 5xx:
  - `department=it` -> Alice, Andy (case-insensitive partial, only A's)
  - `position=dev` -> Developer + Senior Developer
  - `department=IT&position=senior` -> Andy only (AND)
  - `department=Marketing` -> 200 `{"success":true,"count":0,"employees":[]}`
  - `department=  human  ` -> trimmed -> Amy. `department=&position=manager` -> Amy
  - regex chars as text: `.*` -> 0 (doesn't match everything), `R&D (East)` -> Ari, `^Dev` -> 0, `(` -> 200 (no regex crash)
  - 400s: no params, both empty, only spaces ("Provide a department or position to search"), 101 chars ("at most 100"), unknown param `salary` ("Unknown field(s)"), dept twice / `department[$ne]=x` / `department[$regex]=.*` ("Department must be a single text value")
  - 100 chars -> 200
  - B `department=IT` -> only Bob. B `position=e` -> only Bob (never sees A's)
  - no JWT -> 401
  - `GET /employees/:eid` still 200 (route order ok), search results include `profile_picture`
- First run had 2 fails, but that was my test data ("Information Technology" doesn't contain "it"), so I changed it to "IT Support". Also tweaked the validator so array/object params get the clearer "must be a single text value" message instead of "Provide a department or position".
- Test employees deleted afterwards.

**How to test (Postman)**
- Login, then GET `http://localhost:5000/api/v1/emp/employees/search?department=it` with `Authorization: Bearer <token>` -> 200
- `?position=dev`, `?department=it&position=dev`, `?department=nothing` (-> `[]`), no params (-> 400)

**Things you need to do manually**
- Nothing.
---

## Part 5 - Postman collection

**Files created / changed** (all in `backend/postman_collection/`)
- Folder renamed `101555019_COMP3123_Assignment1` -> `101555019_COMP3123_Assignment2` (git mv). Root `.resources/definition.yaml` now has `name` + empty collection variables: tokenA, tokenB, empIdA, empIdADelete, empIdB, empIdPic, picPathOld, picPathNew. They get filled in at runtime, no secrets in the file.
- **A1 requests kept**, with only these changes so they work on the new backend/db:
  - `localhost:3000` -> `localhost:5000` in all 35 A1 files (urls + folder auth rules)
  - The hardcoded A1 ids (`6ad3...`) didn't exist in the new db, so they're variables now:
    - "Create employee (A) - valid" saves `empIdA`, "Create employee (A) - to delete" saves `empIdADelete`, "Create employee (B) - valid" saves `empIdB` (small afterResponse script)
    - Get by id / Update (A), B tries GET/UPDATE/DELETE A's -> `{{empIdA}}`. Delete (A) + Get deleted -> `{{empIdADelete}}`
  - "A tries GET B's employee" moved from the User A folder to the **User B folder** (order 6000) with request-level auth `{{tokenA}}`. B's employee has to exist before A can try to open it, and the User B folder runs after User A.
- **New folder `Search`** (order 5000, folder auth tokenA), each with status tests:
  - by department (`department=engineering`), by position (`position=developer`), both (`department=eng&position=senior`), no match (-> `[]`), invalid: no params / too long (101 chars) / unknown param (all 400), user B can't see A's (tokenB, `department=engineering` -> 200 with 0 results, A's id not included)
- **New folder `Upload`** (order 6000, folder auth tokenA):
  - Create employee with picture (form-data) -> 201 + `/uploads/<32hex>.png`
  - Get uploaded picture (no auth) -> 200 `image/png` + `Cross-Origin-Resource-Policy: cross-origin`
  - Update employee with new picture -> 200, picture path changed
  - Old picture deleted after update -> 404
  - Create - wrong file type (.txt) -> 400 on `profile_picture`
  - Create - file too large (2.5 MB) -> 413
  - Upload to other user's employee (tokenB) -> 403
  - Delete employee with picture -> 204, then the picture url -> 404
- `backend/postman_collection/test-files/` (new): `profile.png`, `profile-new.png` (64x64 real PNGs), `not-an-image.txt`, `too-large.jpg` (2.5 MB of zeros, only used for the 413 test, compresses to almost nothing in git/zip)

**Commands run + output**
- `postman collection lint 101555019_COMP3123_Assignment2` -> `No issues found. Scanned: 50 | Errors: 0 | Warnings: 0`
- Run 1: the Search folder + all A1 requests worked, but Upload failed with `ENOENT ...backend\test-files\profile.png`. The Postman CLI resolves form-data file `src` from the **current folder**, not from the request file. Fixed by using `src: 'test-files/<file>'` and running from `backend/postman_collection`.
- Reset the dev db (`docker exec comp3123-a2-mongo mongosh comp3123_assignment2 --eval "db.dropDatabase()"`, only fake test data was in it), restarted the backend (resets rate limit counters)
- Run 2: `postman collection run 101555019_COMP3123_Assignment2` -> **50 requests, 0 failed. 32 assertions, 0 failed.** Exit 0. uploads/ only has .gitkeep after the run.
  - A1 statuses: signup 201/201/409/409/400/400/400, login 200/200/401/400, create 201, list 200, get 200, update 200, delete 204, get deleted 404, invalid id 400, create invalid x4 400, B create 201, B list 200, B GET/UPDATE/DELETE A's 403, A GET B's 403, missing JWT 401 x2, invalid JWT 401
  - **"Expired JWT" (A1 request) gives 200**, because it just sends the current tokenA. Same as in A1, it only shows 401 if you put an expired token in it (see below).

**How to test**
1. Backend running (`cd backend`, `npm.cmd start`) with the dev mongo container up.
2. **Fresh db** (the A1 requests create fixed users usera/userb and fixed emails, so a 2nd run gets 409s): `docker exec comp3123-a2-mongo mongosh comp3123_assignment2 --quiet --eval "db.dropDatabase()"`
3. `cd backend\postman_collection` then `postman collection run 101555019_COMP3123_Assignment2`
4. Running more than once in 15 min can hit the signup/login rate limit (10 each), so restart the backend between runs.

**Things you need to do manually**
- In the Postman app, if the upload requests can't find the file, re-pick it in Body -> form-data -> profile_picture from `backend/postman_collection/test-files/`.
- Expired JWT screenshot: set `JWT_EXPIRES_IN=1m` in backend/.env, restart, log in, wait over 1 minute, then send "Expired JWT" -> 401 "Token has expired". Put `JWT_EXPIRES_IN=1h` back after.
---

## Part 6 - Vite React app setup

**Files created / changed** (all in `frontend/`)
- Scaffolded with `npx.cmd -y create-vite@9.4.0 frontend --template react --no-immediate --no-interactive --eslint --no-devtools` (React 19, Vite 8, JavaScript, ESLint)
- Removed the template demo: `README.md` (only the root README is ours), `src/App.css`, `src/assets/*` (hero.png, react.svg, vite.svg), `public/icons.svg`
- `src/App.jsx`: just a starter page with an MUI heading "Employee Management App" (routes come in Part 8)
- `src/index.css`: only `body { margin: 0 }`
- `index.html`: title "Employee Management App"
- `vite.config.js`: dev server on port 5173 with `strictPort` (that's the url in the backend CORS_ORIGIN)
- `package.json`: name `101555019_comp3123_assignment2_frontend`. Dependencies added: react-router-dom ^7.18.7, axios ^1.21.1, @mui/material ^9.6.0, @mui/icons-material ^9.6.0, @emotion/react ^11.14.0, @emotion/styled ^11.14.1, @tanstack/react-query ^5.108.4
- Empty folders with `.gitkeep`: `src/api`, `src/components`, `src/pages`, `src/context`, `src/utils`
- `.env.example`: `VITE_API_URL=http://localhost:5000` (the url the browser uses, not the docker service name)
- `.env` (not committed, ignored by root .gitignore): same value for local dev

**Commands run + output**
- `npm.cmd install` + `npm.cmd install react-router-dom axios @mui/material @emotion/react @emotion/styled @mui/icons-material @tanstack/react-query`: found 0 vulnerabilities
- `npm.cmd run lint`: exit 0, no problems
- `npm.cmd run build`: exit 0 (it printed a Rolldown "bundler timings" note about the CSS step being slow, just info, not an error). Deleted dist/ after.
- `npm.cmd run dev`: `VITE v8.4.0 ready`, `Local: http://localhost:5173/`. GET / -> 200 with the right title, /src/App.jsx -> 200
- `git check-ignore`: frontend/.env and frontend/node_modules ignored, frontend/.env.example NOT ignored (good). `git add --dry-run frontend` = 16 files, no .env, no node_modules.

**How to test**
1. `cd frontend` then `npm.cmd run dev`
2. Open http://localhost:5173 -> "Employee Management App" heading (MUI font/style)

**Things you need to do manually**
- There's an empty `frontend/src/assets` folder that Windows/OneDrive wouldn't let me delete ("access denied", probably OneDrive syncing). Git ignores empty folders so it won't be committed. Delete it in File Explorer if you want.
---

## Part 7 - axios client, api files, error messages

**Files created** (all in `frontend/src/`)
- `utils/session.js`: localStorage helpers `getToken`, `getUser` (bad JSON -> null), `saveSession(token, user)`, `clearSession()`. Keys `ema_token` / `ema_user`. AuthContext (Part 8) will use the same helpers.
- `api/axiosClient.js`: one shared axios instance, `baseURL` = `import.meta.env.VITE_API_URL` (also exported as `API_URL`), 15s timeout.
  - request interceptor: adds `Authorization: Bearer <token>` if there is one
  - response interceptor: on **401** -> `clearSession()` + `window.location.replace('/login?expired=1')` (replace = back button can't go back). It skips requests marked `skipAuthRedirect` (the login call) and skips the redirect if you're already on /login (no loop).
- `api/authApi.js`: `signup({username, email, password})`. `login({identifier, password})`: if identifier has `@` it sends `email`, otherwise `username` (trimmed). Returns `{token, user}`.
- `api/employeeApi.js`: `getEmployees`, `getEmployee(id)`, `searchEmployees({department, position})` (only sends the filled ones, trimmed), `toFormData(fields, pictureFile)`, `createEmployee(formData)`, `updateEmployee(id, formData)`, `deleteEmployee(id)` (-> `?eid=`), `getPictureUrl('/uploads/x.png')` -> full url or null
- `utils/errorMessage.js`:
  - `getErrorMessage(error)`: no response -> "Can't reach the server..." (timeout has its own msg), 400 -> "Please fix the following: <backend validation msgs>", 401 -> expired msg / backend msg, 403 -> "You don't have permission...", 404 -> "Not found...", 409 -> backend msg (e.g. "Username already exists"), 413 -> "...Max size is 2 MB.", 429 -> backend rate limit msg, 5xx -> generic server msg. It only uses the backend `message` if it's a normal short string, and never shows stacks or objects.
  - `getFieldErrors(error)`: 400 `errors[]` -> `{ field: message }` for showing errors under each input
- Removed `src/api/.gitkeep` and `src/utils/.gitkeep` (folders have real files now)

**Commands run + output**
- `npm.cmd run lint` -> exit 0. `npm.cmd run build` -> built OK (deleted dist after). `console.` used anywhere in src: **0** (token never logged).
- Scratchpad test (`part7_test.mjs`, not committed): loads the REAL src files through Vite's module loader (so `import.meta.env` works), with fake localStorage/window.location, against the running backend. **42 passed, 0 failed**, backend 0 x 5xx, uploads/ clean after:
  - API_URL = http://localhost:5000 from .env
  - all error message cases (network, timeout, 400 list + field map, 401 expired/login, 403, 404, 409, 413, 429, 500 without stack, weird/HTML bodies)
  - signup 201, duplicate -> "Username already exists"
  - wrong password -> "Invalid username/email or password", and it did NOT redirect or clear the session
  - login with username (with spaces) and with email -> token. Session saved/read back.
  - getEmployees, create with FormData + picture (`/uploads/<32hex>.png`, picture url loads), search (blank filter not sent, no match -> []), update with FormData, getEmployee
  - bad email -> 400 field map `{email: ...}`, .txt picture -> 400 on profile_picture, 3 MB -> 413 "2 MB" msg
  - delete then get -> 404 msg. Wrong port -> "Can't reach the server"
  - bad token on a protected call -> session cleared + `replace('/login?expired=1')`. Already on /login -> no second redirect.

**How to test**
- Nothing is visible in the browser yet (pages use these in Parts 8-13). Lint/build: `cd frontend`, `npm.cmd run lint`, `npm.cmd run build`.

**Things you need to do manually**
- Nothing.
---

## Part 8 - auth context, routes, navbar

**Files created / changed** (all in `frontend/src/`)
- `context/authContext.js`: the context object
- `context/AuthProvider.jsx`: `token` + `user` state, starting from localStorage (survives refresh). `login(token, user)` saves the session. `logout()` = `clearSession()` + `queryClient.clear()` (no cached employees left for the next user) + `navigate('/login', { replace: true })`.
- `context/useAuth.js`: `useAuth()` hook (throws if used outside the provider)
  - (3 small files instead of 1 because the Vite eslint rule wants component files to only export components)
- `components/ProtectedRoute.jsx`: not logged in -> `<Navigate to="/login" replace />`
- `components/PublicOnlyRoute.jsx`: logged in + on /login or /signup -> `<Navigate to="/employees" replace />`
- `components/Navbar.jsx`: MUI AppBar "Employee Management App". Logged out: Login + Sign Up buttons. Logged in: Employees, "Hi, <username>", Logout (with icon).
- `pages/NotFoundPage.jsx`: 404 page with a button back to employees
- `pages/LoginPage, SignupPage, EmployeeListPage, AddEmployeePage, EmployeeDetailsPage, EditEmployeePage`: **placeholders** (just a heading, details/edit show the id). The real pages come in Parts 9-13.
- `App.jsx`: routes `/` -> /employees, `/login` + `/signup` (public only), `/employees`, `/employees/add`, `/employees/:id`, `/employees/:id/edit` (protected), `*` -> NotFound
- `main.jsx`: QueryClientProvider (no retry on 4xx like 403/404, 1 retry for network/5xx, no refetch on window focus) -> BrowserRouter -> AuthProvider -> CssBaseline + App
- Removed `.gitkeep` from components/, context/, pages/

**Commands run + output**
- `npm.cmd run lint` exit 0, `npm.cmd run build` built OK
- Browser test: installed `playwright-core` in my **scratchpad** (not in the project) and used the Edge that's on Windows, headless. Backend + `npm run dev` running. The session was put in localStorage the same way the app does it (the real login form is Part 9). **30 passed, 0 failed**:
  - logged out: `/`, `/employees`, `/employees/add`, `/employees/abc`, `/employees/abc/edit` -> /login. Navbar shows the title + Login/Sign Up, no Logout. `/signup` works, unknown url -> 404 page.
  - logged in: /employees shows, navbar shows Logout + "Hi, <username>". /login, /signup and / -> /employees. **Refresh keeps the session.** Add/details/edit routes work, 404 still shows the logged in navbar.
  - Logout -> /login, localStorage cleared, navbar back to Login/Sign Up. **Pressed Back 4 times: never showed a protected page** (always ended on /login). Typing /employees -> /login. Refresh after logout -> still logged out.
  - no console errors, token never in the console

**How to test**
1. Backend + `cd frontend`, `npm.cmd run dev`, open http://localhost:5173
2. Logged out: try http://localhost:5173/employees -> you land on /login. Try /whatever -> 404 page.
3. (Real login comes in Part 9.) For now, to see the logged in navbar: log in with Postman, then in the browser DevTools console run `localStorage.setItem('ema_token','<token>'); localStorage.setItem('ema_user', JSON.stringify({username:'usera'}))` and refresh. Then click Logout and press Back, you should stay on /login.

**Things you need to do manually**
- Nothing.
---

## Part 9 - Login + Signup pages

**Files created / changed** (all in `frontend/src/`)
- `utils/authValidation.js` (new): `validateSignup` and `validateLogin`, the same rules as the A1 backend `userValidators.js`:
  - username: required, 3-30 chars, only letters/numbers/`. _ -`
  - email: required, valid format, max 100
  - password (signup): 8-64 chars, needs an uppercase, a lowercase and a number. Login password: required, max 64
  - login box: required. If it has `@` it must be a valid email, otherwise username max 30
- `pages/SignupPage.jsx`: controlled form (username, email, password) in an MUI Paper.
  - Validates on submit, then live as you type after the first submit. Helper text shows the rules.
  - `useMutation` for the request. While loading, the button is disabled with a spinner + "Creating account...".
  - Backend errors: 400 -> messages under the fields + alert. 409 "Username/Email already exists" -> alert + under that field. 429/network -> alert (from `getErrorMessage`).
  - Success -> `/login` (replace) with the username passed along (the backend doesn't return a token on signup)
- `pages/LoginPage.jsx`: one "Username or email" box + password.
  - Same validation/loading pattern. 401 -> "Invalid username/email or password" (no redirect, Part 7's skipAuthRedirect). 429 -> rate limit message. Network down -> "Can't reach the server...".
  - Shows "Account created! You can log in now." + pre-fills the username after signup. Shows "Your session has expired..." when it gets `?expired=1` (from the axios 401 interceptor).
  - Success -> `login(token, user)` from AuthContext -> `/employees` (replace)
- Both forms: `noValidate` (we show our own errors), labels on every field, `autoComplete` set (username/email/current-password/new-password), Enter key submits.

**Commands run + output**
- `npm.cmd run lint` exit 0. `npm.cmd run build` OK. Vite prints the "some chunks are larger than 500 kB" warning (MUI is big), just a warning.
- Browser test (headless Edge, scratchpad, backend + vite running): **36 passed, 0 failed**. Backend 0 x 5xx, test passwords not in the backend log.
  - signup: labels work, empty submit -> 3 required errors and **no request sent**, live errors for short/bad-char username, bad email, and each password rule, fixing clears the errors
  - signup loading: button disabled + "Creating account..." (request slowed down on purpose), Enter key submits
  - signup success -> /login, success alert, username pre-filled
  - duplicate username -> 409 alert + username field error. Duplicate email -> 409 alert + email field error.
  - email `a@b.c` passes the client check but the server rejects it -> "Please fix the following: Email must be a valid email address."
  - login: empty -> required errors + no request, `bad@` -> email error, 31 chars -> username error
  - wrong password -> "Invalid username/email or password", stays on /login. Server blocked -> "Can't reach the server..."
  - login loading: disabled + "Logging in...". Login with username -> /employees, navbar "Hi, <name>", token saved. Logout, then login with email (Enter key) works.
  - `/login?expired=1` -> session expired warning
  - kept failing logins -> **429 "Too many login attempts. Please try again after 15 minutes."** shown in the UI
  - no JS errors in console, no token/password in console
  - First run was 35/36: the "success alert" check read the page too fast after the redirect (the username pre-fill already passed). Made the test wait for the text and it passed. Not an app bug.

**How to test**
1. Backend + `npm.cmd run dev` in frontend, open http://localhost:5173/signup
2. Click Sign Up empty -> 3 errors. Try a weak password -> rule message. Sign up for real -> login page with green alert + username filled in.
3. Sign up again with the same username -> "Username already exists"
4. Wrong password -> red alert. Right password -> employees page.
5. Rate limit: 10+ wrong logins within 15 min -> "Too many login attempts..." (restart the backend to reset it)

**Things you need to do manually**
- Nothing. Screenshots for later: signup errors, 409, login 401, 429, session expired message.
---

## Part 10 - Employee list page

**Files created / changed** (all in `frontend/src/`)
- `utils/format.js` (new): `formatSalary` (`Intl.NumberFormat en-CA CAD` -> `$75,000.00`), `formatDate` (uses UTC so `2024-03-15` shows as "Mar 15, 2024", not the day before), `fullName`
- `components/EmployeeAvatar.jsx` (new): MUI Avatar with the picture (`getPictureUrl`) + alt "Photo of <name>". No picture (or it fails to load) -> initials placeholder. Will be reused on the details page.
- `components/ConfirmDialog.jsx` (new): reusable MUI Dialog (title, message, Cancel/Delete). Delete shows a spinner + "Deleting..." while it runs, and the dialog can't be closed mid-delete. aria-labelledby/describedby set.
- `components/EmployeeTable.jsx` (new): MUI Table columns **Picture, Name (+email under it), Position, Department, Salary, Date Joined, Actions**. Actions = View / Update (links) / Delete icon buttons with tooltips + aria-labels like "Delete Alice Smith". Part 11 search will reuse it.
- `pages/EmployeeListPage.jsx`: `useQuery(['employees'])`.
  - **Loading**: spinner + "Loading employees..."
  - **Error**: Alert with the friendly message + "Try again" button
  - **Empty**: "No employees yet" box with an Add Employee button
  - Page header with an "Add Employee" button (-> /employees/add)
  - **Delete**: confirm dialog -> `useMutation(deleteEmployee)` -> success Snackbar "<name> was deleted." / error Snackbar (friendly msg) -> the list refreshes (`invalidateQueries`) either way

**Commands run + output**
- First build failed: `@mui/icons-material/PeopleOutline` doesn't exist in MUI 9 (it's `PeopleOutlined`). Fixed. Then lint exit 0, build OK.
- Browser test (headless Edge, scratchpad): first run crashed in MY test script (a "slow down" route handler fired after I removed it, so Playwright said "Route is already handled"). Not an app bug. Fixed the test, reset the dev db + removed the 1 test image it left in uploads/, reran: **26 passed, 0 failed**, backend 0 x 5xx, uploads/ clean after:
  - empty state "No employees yet" + Add button
  - loading state shows (request slowed down)
  - user A sees only A's 2 rows (not B's), headers correct
  - salary `$75,000.00` / `$62,000.50`, dates `Mar 15, 2024` / `Jan 1, 2023` (no off-by-one)
  - Alice's thumbnail really loads from `http://localhost:5000/uploads/...` (naturalWidth > 0) with alt text. Carl with no picture shows "CJ".
  - View/Update links go to `/employees/:id` and `/employees/:id/edit`
  - Delete: dialog shows the name, Cancel keeps the row, Delete -> "Carl Jones was deleted." + row gone + gone in the backend too
  - delete error (404) -> error snackbar "Not found..."
  - server down -> "Can't reach the server..." + Try again works
  - logout -> login as B -> only B's employee (no cached A data)
  - bad token -> 401 -> /login?expired=1 with the expired message + session cleared
  - no JS errors in console

**How to test**
1. Login -> /employees. New user: "No employees yet".
2. Add employees (Postman for now, the Add page is Part 12) -> refresh -> table with pictures/initials, formatted salary + date.
3. Click the trash icon -> dialog -> Delete -> green snackbar, row gone.

**Things you need to do manually**
- Nothing.
---

## Part 11 - Search on the list page

**Files created / changed** (all in `frontend/src/`)
- `utils/useDebounce.js` (new): `useDebounce(value, 400)`, only gives the new value after typing stops for 400 ms
- `components/SearchBar.jsx` (new): MUI Paper `role="search"` with labelled **Department** and **Position** boxes (search icon, max 100 chars like the backend) + a **Clear** button (disabled when both are empty)
- `pages/EmployeeListPage.jsx`:
  - filters state -> debounced -> trimmed. If either has text it calls the **backend** `GET /api/v1/emp/employees/search` (`searchEmployees`), otherwise the normal list. No filtering in the browser.
  - query key `['employees', 'search', {department, position}]`, so delete's `invalidateQueries(['employees'])` refreshes search results too
  - `placeholderData: keepPreviousData` keeps the old rows while the next search loads, with a thin LinearProgress bar
  - same `EmployeeTable` for results + "N results found"
  - no matches -> "No employees match your search" box + "Clear search" button (different from "No employees yet")

**Commands run + output**
- `npm.cmd run lint` exit 0, `npm.cmd run build` OK
- Browser test (headless Edge, scratchpad). A has Alice (Engineering/Software Developer), Andy (Engineering/QA Lead), Amy (Human Resources/HR Manager). B has Bob (Engineering/Developer). Output said 26 passed, 0 failed, but 1 of those was an always-true placeholder in my script, so **25 real checks passed**. Backend 0 x 5xx and 0 x 4xx on search.
  - full list first, labels + search landmark, Clear disabled when empty
  - typing "eng" one key at a time -> **only 1 request** (debounce), sent to the backend search api with `department=eng` only -> Alice + Andy, "2 results found", B's Bob not shown
  - "eng" + "dev" -> request has both params -> Alice, "1 result found". Position only "manager" -> Amy.
  - "zzz" -> "No employees match your search". "Clear search" -> full list + boxes emptied. Clear button -> full list + disabled again.
  - "(.*" -> treated as text, no match, no error. Only spaces -> no request, full list.
  - box stops at 100 chars, no 400 error
  - deleting from search results -> results refresh
  - user B searching "engineering" -> only Bob
  - no JS errors in console

**How to test**
1. Login, have a few employees in different departments/positions
2. Type in Department -> after a moment the table filters (DevTools Network shows `/employees/search?department=...`)
3. Add Position too -> both apply. Type nonsense -> "No employees match your search". Clear -> full list.

**Things you need to do manually**
- Nothing. Screenshot for later: search by department, by position, and the no-results message.
---

## Part 12 - Add employee page

**Files created / changed** (all in `frontend/src/`)
- `utils/employeeValidation.js` (new): `validateEmployee` with the same rules as A1 `employeeValidators.js`:
  - first/last name required, max 50. Position/department required, max 100.
  - email required, valid, max 100
  - salary required, > 0, max 10,000,000
  - date of joining required, YYYY-MM-DD, not in the future
  - `validatePicture(file)`: jpeg/png/webp, the mimetype AND the extension have to match (same as multer), max 2 MB. Also `todayString()`, `PICTURE_ACCEPT`.
- `components/ImagePicker.jsx` (new): avatar preview (person icon if empty) + "Choose picture" button. The real `<input type=file>` is hidden and the button clicks it, so it works with the keyboard (a `<label>` button can't be tabbed to). Remove button, "Selected: <file>", help text "Optional. JPEG, PNG or WEBP, max 2 MB." which turns into the error (role=alert).
- `components/EmployeeForm.jsx` (new, **Part 13 Edit will reuse it**): controlled form, MUI Grid (2 columns, 1 on small screens).
  - Fields: First name, Last name, Email, Position, Department, Salary (`$` adornment, number), Date of joining (date input, `max` = today). All labelled + required, with maxLength like the backend.
  - Validates on submit, then live as you type. A bad picture is rejected right away (not kept) and the submit is blocked until it's removed/replaced.
  - Preview uses FileReader (data url), so it works fine with React StrictMode.
  - Sends trimmed values. Backend errors: 400 -> under each field, 409 -> under email, 413 / picture 400 -> picture error (and the file is dropped), anything else -> alert. "Saving..." + everything disabled while saving.
- `pages/AddEmployeePage.jsx`: Paper + form. Submit = `createEmployee(toFormData(values, picture))` (multipart) -> refresh the list cache -> `/employees` with a success message. Cancel -> /employees.
- `pages/EmployeeListPage.jsx`: shows the success message from add/edit as a snackbar, then clears it from history (a refresh doesn't show it again)

**Commands run + output**
- `npm.cmd run lint` exit 0, `npm.cmd run build` OK
- Browser test (headless Edge, scratchpad). Runs 1-2 failed because of MY test: MUI adds " *" to required labels so exact label matching found nothing, and I read the h1 before the page rendered. Debugged (page rendered fine, no errors) and fixed the test.
- Run 2 also showed one app tweak: after a server-side picture error the bad file stayed attached. Now it gets dropped like a client-side bad file. Reset the test data (a test crash had skipped cleanup), reran: **38 passed, 0 failed**, backend 0 x 5xx, uploads/ clean:
  - Add Employee button -> page, 7 labelled fields, date max = today
  - empty submit -> "Please fix the highlighted fields." + 7 "... is required" + **no POST sent**
  - bad email, salary -5 / 0 / 20,000,000, future date -> right messages. First name stops at 50 chars.
  - "Choose picture" opens the file picker with the **keyboard (Enter)**
  - .txt, .gif, png-named-.jpg, 2.5 MB -> right picture errors. Submit blocked while the error shows, Remove clears it.
  - valid png -> preview (data:image/png) + "Selected: profile.png"
  - submit -> "Saving..." + disabled, sent as **multipart/form-data** -> list + "Dana Lee was added." snackbar, new row with the uploaded picture loaded, `$58,000.50`, `Aug 20, 2024`. Refresh doesn't show the snackbar again.
  - duplicate email -> 409 under email. `a@b.c` -> backend 400 under email.
  - fake server 413 -> picture error + alert, file dropped, submit blocked until Remove
  - server down -> network alert, stays on the page
  - add with no picture -> initials "NN" in the table. Cancel -> /employees.
  - no JS errors in console. Backend had exactly the 2 expected employees.

**How to test**
1. Login -> Add Employee
2. Click Add Employee empty -> all errors. Pick a .txt -> picture error. Pick a png -> preview.
3. Fill everything -> Add -> back on the list with a green snackbar + the picture in the table

**Things you need to do manually**
- Nothing. Screenshots for later: add form with errors, picture preview, success snackbar.
---

## Part 13 - View details + Edit pages

**Files created / changed** (all in `frontend/src/`)
- `api/useEmployeeQuery.js` (new): `useQuery(['employees','one',id])` for one employee. It starts with 'employees', so add/edit/delete refreshing `['employees']` refreshes it too.
- `components/PageError.jsx` (new): friendly error box (role=alert):
  - **403** -> lock icon, "Access denied", "This employee belongs to another user..." (no retry button)
  - **404**, or **400** (garbage id in the url) -> "Employee not found"
  - anything else (network/5xx) -> "Something went wrong" + friendly msg + **Try again**
  - always a "Back to employees" button
- `pages/EmployeeDetailsPage.jsx`: loading spinner -> Paper with a big picture (initials if none), name (h1), position + department chips, then **all fields**: first name, last name, email, position, department, salary (currency), date of joining, added on, last updated, picture (Uploaded / No picture). Buttons: Back to list, Edit.
- `pages/EditEmployeePage.jsx`: loads the employee -> the same `EmployeeForm` from Part 12, pre-filled (salary as text, date cut to YYYY-MM-DD), current picture shown with a **"Replace picture"** button + new preview. Same validation. Save = `PUT` FormData -> refresh the cache -> list with "<name> was updated." Cancel -> details page. 403/404 -> PageError (no form shown).
- First build failed: `@mui/icons-material/ErrorOutline` doesn't exist in MUI 9 -> `ErrorOutlined`. Fixed.

**Commands run + output**
- `npm.cmd run lint` exit 0, `npm.cmd run build` OK
- Browser test (headless Edge, scratchpad). A has Alice (with pic) + Carl (no pic), B has "Bob Secret". **36 passed, 0 failed** (first run), backend 0 x 5xx, uploads/ clean after:
  - details: loading state, name h1, all fields incl. `$75,000.00` + `Mar 15, 2024`, big picture really loads. Carl -> "CJ" + "No picture". Back to list works.
  - edit: pre-filled with every value, current picture + "Replace picture"
  - edit validation: empty name, salary -1, future date -> errors and **no PUT sent**
  - edit to an email another employee has -> 409 under email. Bad picture -> rejected.
  - replace picture + change position/salary -> preview -> PUT multipart -> "Alice Smith was updated." -> row shows the new values, backend has the new picture, **old file is gone (404)**, list thumbnail shows the new picture
  - edit without a new picture keeps the picture. Cancel -> details page.
  - **A types B's employee id in the URL** -> "Access denied", none of B's data on the page. `/employees/<B's id>/edit` -> Access denied and **no form**.
  - unknown id / garbage id / garbage id on edit / deleted employee -> "Employee not found"
  - server down -> "Something went wrong" + Try again, which works
  - B opening A's edit page -> Access denied. B opening own employee -> works.
  - no JS errors in console

**How to test**
1. Login -> eye icon on a row -> details. Edit -> change things + Replace picture -> Save -> snackbar.
2. Two users: copy an employee id from user A's details URL, log in as B, paste `/employees/<id>` -> "Access denied"
3. `/employees/abc` -> "Employee not found"

**Things you need to do manually**
- Nothing. Screenshots for later: details page, edit page with preview, Access denied (two-user), not found.
---

## Part 14 - UX pass

**Files created / changed** (all in `frontend/src/`)
- `theme.js` (new): one MUI theme for the whole app. Primary blue `#1565c0`, teal secondary, light grey page background `#f4f6f8`, rounded corners (10), bold h4/h5, buttons not ALL CAPS, bold grey table headers. `responsiveFontSizes` makes headings smaller on phones.
- `main.jsx`: wraps the app in `<ThemeProvider theme={theme}>` (CssBaseline inside it so the background color applies)
- `components/EmployeeTable.jsx`: on phones (<600px) Department, Salary and Date Joined are hidden. On tablets (<900px) Salary and Date are hidden. Long emails wrap. Action buttons wrap instead of overflowing.
- `components/Navbar.jsx`: "Hi, <username>" is hidden on phones so the bar fits
- Everything else from Parts 9-13 was already OK (labels, keyboard, snackbars), so no other changes.

**Commands run + output**
- `npm.cmd run lint` exit 0, `npm.cmd run build` OK
- UX browser test (headless Edge, scratchpad): **33 passed, 0 failed** (run before and after adding responsiveFontSizes):
  - theme really applied: app bar `rgb(21,101,192)`, page background `rgb(244,246,248)`, buttons not uppercase
  - keyboard: login field focused on load -> Tab -> password -> Tab -> Login button -> Enter logs in. On the list: focus Delete + Enter opens the dialog with focus on Cancel, Escape closes it.
  - snackbars: success after delete, error snackbar after a failed (403) delete
  - **375px phone**: login, signup, list, add, details, edit, access denied and 404 all have **0px sideways scroll**, every input has a label, every img has alt, exactly one h1
  - phone list shows Picture/Name/Position/Actions, action buttons still visible. Navbar shows Logout, hides "Hi".
  - 768px tablet: no sideways scroll, shows Department too
  - no JS errors or React warnings in the console
- Looked at screenshots (desktop list, phone list, phone add form): table fits on the phone, form is 1 column, theme looks consistent. (The plain blue circle on Alice is the actual test picture, profile.png is a solid blue square.)

**How to test**
- Browser DevTools -> device toolbar -> iPhone SE (375px): list, add, details, edit should all fit with no sideways scroll
- Tab through the login form, and use Tab/Enter/Escape on the delete dialog

**Things you need to do manually**
- Nothing.
---

## Part 15 - Docker

**Files created**
- `backend/Dockerfile`: `node:20-alpine`, `npm ci --omit=dev`, copies only `src/`, makes `uploads/` + `logs/` owned by the `node` user, **runs as non-root `node`**, `NODE_ENV=production`, `EXPOSE 5000`, `HEALTHCHECK` = `wget http://localhost:5000/health` every 30s (fails if the DB is down because /health returns 503 then)
- `backend/.dockerignore`: node_modules, .env*, logs, uploads, postman_collection, Dockerfile...
- `frontend/Dockerfile`: multi-stage. **Build** (`node:20-alpine`, `npm ci`, `ARG VITE_API_URL=http://localhost:5000` -> `npm run build`) -> **serve** (`nginx:alpine`, copies `dist/` + nginx.conf, port 80)
- `frontend/nginx.conf`: `try_files $uri $uri/ /index.html` (**SPA fallback**, so refreshing `/employees/123` works), long cache for hashed `/assets/`, `no-cache` on index.html, `server_tokens off`
- `frontend/.dockerignore`: node_modules, dist, .env*...
- `docker-compose.yml`, 4 services:
  - `mongo` (mongo:7): named volume `mongo_data`, **no ports published** (only the containers can reach it), healthcheck = mongosh ping
  - `mongo-express` (1.0.2): `8081:8081`, basic auth from `MONGO_EXPRESS_USERNAME` / `MONGO_EXPRESS_PASSWORD` in .env (compose refuses to start if they're missing)
  - `backend`: build ./backend, `5000:5000`, `env_file: .env` (JWT_SECRET, JWT_EXPIRES_IN), plus fixed `MONGODB_URI=mongodb://mongo:27017/comp3123_assignment2`, `CORS_ORIGIN=http://localhost:3000`, `PORT`, `NODE_ENV`. Named volume `uploads_data:/app/uploads`, healthcheck, waits for mongo healthy.
  - `frontend`: build ./frontend with `VITE_API_URL=http://localhost:5000`, `3000:80`, waits for backend healthy
- `.env.example` (root): JWT_SECRET, JWT_EXPIRES_IN, MONGO_EXPRESS_USERNAME, MONGO_EXPRESS_PASSWORD (placeholders only)
- `.env` (root, **not committed**): real random JWT secret + mongo-express password, generated with node crypto right into the file and never printed. `git check-ignore` confirms it's ignored.
- No secrets in docker-compose.yml or either Dockerfile (searched).

**Commands run + output**
- Ports 3000/5000/8081 were free (your other project uses 27017/9000/8181/6379/5432, untouched)
- `docker compose config --quiet` -> exit 0
- `docker compose up --build -d` -> both images built (vite build OK inside the container), 2 volumes + network created, mongo healthy -> mongo-express + backend started -> backend healthy -> frontend started. Exit 0.
- `docker compose ps`: backend Up (healthy) 5000, frontend Up 3000->80, mongo Up (healthy) **27017/tcp only (not published)**, mongo-express Up 8081
- `GET :5000/health` -> 200, db connected, `comp3123_assignment2`
- `:3000/` -> 200 text/html. `:3000/employees/abc/edit` -> 200 index.html (nginx SPA fallback)
- built JS contains `http://localhost:5000` and NOT `backend:5000` (the browser url is correct)
- CORS: Origin localhost:3000 allowed. 5173 not allowed in docker (CORS_ORIGIN is only 3000 there).
- mongo-express: no login -> 401, login from .env -> 200
- inside backend container: `whoami` = node, /app has only logs, node_modules, package files, src, uploads (no .env, no postman), uploads owned by node
- **Browser end-to-end against the docker app (headless Edge): 11 passed, 0 failed**: signup A+B in the UI, B adds an employee, A sees an empty list, A adds Alice **with picture** (thumbnail loads from `http://localhost:5000/uploads/...`), adds Carl, list shows only A's 2, search "eng" -> Alice, view, edit -> updated, delete -> gone, deep link refresh to B's employee -> nginx serves the app + "Access denied", logout + back -> /login, no console errors
- **Persistence**: `docker compose down` (no -v) + `docker compose up -d` -> backend healthy again -> **3 passed**: same user can log in, Alice still there, **same picture url still serves the file** (uploads_data + mongo_data volumes work)
- Logs check (compose logs + /app/logs/app.log, the ones after the restart): JWT secret, mongo-express password, test password and any JWT-looking token -> **none found**, 0 x 5xx

**How to test**
1. Copy `.env.example` to `.env` in the repo root and put real values in (already done on your machine)
2. `docker compose up --build`
3. App: http://localhost:3000. API: http://localhost:5000/health. Mongo Express: http://localhost:8081 (login from .env)
4. `docker compose down` keeps the data. `docker compose down -v` wipes the db + pictures.

**Things you need to do manually**
- The docker stack is **still running** so you can look at it. Stop it with `docker compose down` when you're done (local dev uses port 5000 too).
- Your mongo-express login is in the root `.env` (`MONGO_EXPRESS_USERNAME` / `MONGO_EXPRESS_PASSWORD`). Open the file to see it. I didn't print it.
- **Heads up:** `node:20` reached end-of-life in April 2026 (no more security updates). I used `node:20-alpine` because the instructions asked for it. If the prof doesn't require 20, swapping both Dockerfiles to `node:22-alpine` is a one-line change each.
- The docker db has the test users `dock_a_*` / `dock_b_*` (fake) + Alice. `docker compose down -v` clears it if you want a clean db for screenshots.
---

## Part 16 - README.md

**Files created**
- `README.md` (repo root), exactly the prof's sections:
  1. **Project**: purpose, tech table, ASCII architecture diagram (browser -> frontend nginx -> backend -> mongo, plus the uploads volume and mongo-express), full folder structure
  2. **Installation & Running**: clone, copy `.env.example`, `docker compose up --build` + URLs (app :3000, health :5000, mongo-express :8081), down vs down -v, local run without Docker (backend + frontend steps, :5173), Postman run steps (Postman app + CLI, empty db, rate limit note)
  3. **Configuration**: every env var for root `.env`, `backend/.env`, `frontend/.env` (placeholders only, no real values), plus what compose sets itself
  4. **API**: table of every endpoint with auth + success code (incl. **search** and **/uploads**), employee fields, search rules + example response, picture upload rules, error JSON shape, status code table (400/401/403/404/409/413/429/500)
  5. **Authentication & Authorization**: signup/login/JWT/middleware, ownership queries, 403 vs 404, two-user test, frontend session/guards/logout/expired
  6. **Security**: bcrypt, JWT, Helmet (+ the CORP setting), CORS, rate limits, validation, search injection protection, upload safety, errors, secrets, docker (non-root, mongo not exposed)
  7. **Frontend**: routes table, main components, session, Axios config (interceptors), error messages, React Query, **Vite build-time env note** + nginx fallback
  8. **Logging & Health Check**: what is / isn't logged, /health example + 503 + docker healthcheck
  9. **Known Limitations**: localStorage JWT/no refresh token, in-memory rate limit, upload checks + public urls, no pagination, VITE_API_URL baked in, docker CORS/logs, Postman needs empty db, mongo-express dev only, node 20 EOL
  10. **Sample Test Credentials**: usera / userb (fake, the ones the Postman collection creates)

**Checks run**
- Every fact checked against the code: sample users match the Postman signup requests (`usera@test.com` / `userb@test.com`, `Password123`), all 17 Search/Upload Postman requests have `pm.test`, live Helmet headers from the docker backend (CSP, HSTS, X-Frame-Options present, X-Powered-By not), bcrypt 10 rounds (User model), rate limits (rateLimiters.js), limits/rules (validators + multer)
- Searched the README for anything secret-looking (JWTs, 64-hex secrets): none

**How to test**
- Open README.md on GitHub after the push (the diagram + tables render there). The links in it point at real folders.

**Things you need to do manually**
- Nothing. (Part 17 lists the screenshots. If you want them shown in the README, tell me and I'll add a small Screenshots section once you've taken them.)