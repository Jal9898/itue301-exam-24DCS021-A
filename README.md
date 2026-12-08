# SwiftParcel – Courier Booking & Tracking System

## 1. Project Introduction
**SwiftParcel** is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) courier booking and tracking web application. Customers can register, log in, calculate live shipping charges, book parcels from operational hubs, filter their shipments by status, and cancel eligible bookings. Courier agents use a lazy-loaded Agent Panel to advance parcel delivery statuses and toggle hub operational availability.

---

## 2. Features
- **JWT Role-Based Authentication**: Customer registration, login, 1-hour JWT expiration, `bcryptjs` password hashing, and protected customer/agent routes.
- **Live Fare Calculation**: Real-time pricing during booking using `(50 + 20 * weightKg)` with a `1.5x` multiplier for `express` service, rounded to the nearest rupee (validated and recalculated server-side).
- **Parcel Booking & Tracking**: Unique `SP`-prefixed tracking IDs, origin hub validation, status filtering (`All`, `booked`, `in-transit`, `out-for-delivery`, `delivered`, `cancelled`), and owner-only cancellation of `booked` parcels.
- **Agent Operations Panel**: Forward-only status progression (`booked -> in-transit -> out-for-delivery -> delivered`) and hub operational management.
- **In-Memory Caching**: `node-cache` caches `GET /api/v1/hubs` (`hubs:all`, TTL 60s) with `X-Cache: HIT/MISS` headers and invalidates on `PATCH /api/v1/hubs/:id`.
- **Event-Driven Notifications**: Custom `EventEmitter` (`parcel-booked`) runs a non-blocking 2-second simulated SMS/email notification after `HTTP 201` is returned.
- **Code Splitting**: `AgentPanel` is lazy-loaded via `React.lazy` and `Suspense`, generating a separate JavaScript bundle chunk.

---

## 3. Technologies
- **Frontend**: React 18, Vite, React Router DOM v6, Context API, CSS3, `React.lazy` & `Suspense`
- **Backend**: Node.js, Express.js, Mongoose, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `node-cache`, Node.js `EventEmitter`, `dotenv`, `cors`
- **Database**: MongoDB

---

## 4. Project Folder Structure
```text
swiftparcel/
  frontend/
    src/
      components/
        NavBar.jsx
        ParcelCard.jsx
        ProtectedRoute.jsx
      pages/
        LoginPage.jsx
        BookParcelPage.jsx
        MyParcelsPage.jsx
        AgentPanel.jsx
      context/
        AuthContext.jsx
      App.jsx
      main.jsx
      index.css
    .env.example
    index.html
    vite.config.js
    package.json

  backend/
    config/
      db.js
    models/
      Customer.js
      Hub.js
      Parcel.js
    middleware/
      requestLogger.js
      authGuard.js
      authorize.js
      validateParcel.js
    routes/
      authRoutes.js
      hubRoutes.js
      parcelRoutes.js
    events/
      parcelEvents.js
    listeners/
      notificationListener.js
    server.js
    seed.js
    .env.example
    package.json

  .gitignore
  README.md
  SwiftParcel_Postman_Collection.json
  24DCS021_SetA_Report_Template.md
```

---

## 5. MongoDB Setup Instructions
1. Start local MongoDB Community Server (or ensure the Windows `MongoDB` service is running):
   ```powershell
   net start MongoDB
   ```
   *(Or run `mongod --dbpath <your-data-path>` in a terminal if using portable binaries.)*
2. Verify connection in MongoDB Compass using:
   ```text
   mongodb://127.0.0.1:27017/swiftparcel
   ```
3. Run the seed script from `backend/` (after installing dependencies) to create 4 hubs (including 1 non-operational hub), a default customer, a default agent, and 2 sample parcels:
   ```powershell
   npm run seed
   ```

### Creating an Agent Account Manually (Alternative to Seed Script)
Registration via `POST /api/v1/auth/register` always assigns `role: "customer"`. To promote an existing user to an agent in MongoDB (`mongosh` or MongoDB Compass):
```javascript
use swiftparcel
db.customers.updateOne(
  { email: "agent@swiftparcel.com" },
  { $set: { role: "agent" } }
)
```

---

## 6. Environment Variable Setup
Create `.env` files from `.env.example` in both `backend/` and `frontend/`:

**`backend/.env`:**
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
JWT_SECRET=swiftparcel_super_secret_exam_key_2026
CLIENT_URL=http://localhost:5173
```

**`frontend/.env`:**
```env
VITE_API_URL=http://localhost:5000/api/v1
```

---

## 7. Frontend and Backend Installation Commands
```powershell
# Backend dependencies
cd swiftparcel/backend
npm install

# Frontend dependencies
cd ../frontend
npm install
```

---

## 8. How to Start Frontend and Backend
Open two separate terminals:

**Terminal 1 — Seed & Start Backend:**
```powershell
cd swiftparcel/backend
npm run seed
npm run dev
```
*(Or `npm start` for production Node execution on `http://localhost:5000`.)*

**Terminal 2 — Start Frontend:**
```powershell
cd swiftparcel/frontend
npm run dev
```
*(Runs Vite dev server on `http://localhost:5173`.)*

**Production Build (Frontend):**
```powershell
cd swiftparcel/frontend
npm run build
```

### Default Seeded Test Accounts
- **Customer**: `customer@swiftparcel.com` / `password123`
- **Agent**: `agent@swiftparcel.com` / `agent123`

---

## 9. API Endpoint Documentation
Base URL: `http://localhost:5000/api/v1`

| # | Method | Endpoint | Auth / Role | Description |
|---|--------|----------|-------------|-------------|
| 1 | `POST` | `/auth/register` | Public | Registers a new customer (`role` forced to `customer`), hashes password, returns JWT + customer. |
| 2 | `POST` | `/auth/login` | Public | Verifies credentials, returns 1-hour JWT + customer profile. |
| 3 | `GET` | `/hubs` | Public | Lists all hubs sorted by name. Uses `node-cache` (`hubs:all`, 60s TTL) and sets `X-Cache: MISS` / `HIT`. |
| 4 | `PATCH` | `/hubs/:id` | Bearer JWT (`agent`) | Updates `isOperational` flag on a hub and invalidates `hubs:all` cache. |
| 5 | `POST` | `/parcels` | Bearer JWT | Validates input, verifies hub exists and is operational, calculates charge on server, saves parcel (`201`), emits `parcel-booked`. |
| 6 | `GET` | `/parcels/my` | Bearer JWT | Returns authenticated customer's parcels sorted newest first (`createdAt: -1`) with `originHubId` populated (`name`, `city`). |
| 7 | `PATCH` | `/parcels/:id/cancel` | Bearer JWT (Owner) | Cancels parcel only if owned by caller (`403` otherwise) and status is `booked` (`400` otherwise). |
| 8 | `PATCH` | `/parcels/:id/status` | Bearer JWT (`agent`) | Advances parcel strictly along `booked -> in-transit -> out-for-delivery -> delivered` (`400` for backward/skipped). |

---

## 10. Richardson Maturity Model Level
**Level 2 (HTTP Verbs + Resource URIs + Status Codes)**
SwiftParcel exposes noun-based resource URIs (`/hubs`, `/parcels`, `/auth`) with proper HTTP methods (`GET`, `POST`, `PATCH`) and semantically accurate HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`). It does not implement Level 3 HATEOAS hypermedia links in response payloads.

---

## 11. Bundle Size Comparison Table (Before & After Lazy Loading)
*Instructions: Run `npm run build` in `frontend/` before and after lazy-loading `AgentPanel`, then record the exact Vite output sizes below (do not fabricate values).*

| Build Configuration | Main Entry Chunk (`index-*.js`) | Lazy Chunk (`AgentPanel-*.js`) | Total Initial JS Loaded on `/` |
|---------------------|---------------------------------|--------------------------------|--------------------------------|
| Before Lazy Loading (eager import) | `[RECORD_ACTUAL_KB]` | `N/A (bundled in main)` | `[RECORD_ACTUAL_KB]` |
| After Lazy Loading (`React.lazy`) | `[RECORD_ACTUAL_KB]` | `[RECORD_ACTUAL_KB]` | `[RECORD_ACTUAL_KB]` |

---

## 12. Cache Response-Time Table (`GET /api/v1/hubs`)
*Instructions: Send 1 initial request (MISS) and subsequent requests within 60s (HIT) using Postman or `curl` / browser DevTools, and record the observed `X-Cache` header and response time.*

| Request # | Expected `X-Cache` Header | Observed `X-Cache` Header | Response Time (ms) |
|-----------|---------------------------|---------------------------|--------------------|
| Run 1 (cold / after invalidation) | `MISS` | `[RECORD_HEADER]` | `[RECORD_MS]` |
| Run 2 (cold / after invalidation) | `MISS` | `[RECORD_HEADER]` | `[RECORD_MS]` |
| Run 3 (cold / after invalidation) | `MISS` | `[RECORD_HEADER]` | `[RECORD_MS]` |
| Run 1 (warm cache) | `HIT` | `[RECORD_HEADER]` | `[RECORD_MS]` |
| Run 2 (warm cache) | `HIT` | `[RECORD_HEADER]` | `[RECORD_MS]` |
| Run 3 (warm cache) | `HIT` | `[RECORD_HEADER]` | `[RECORD_MS]` |

---

## 13. Cache Performance Interpretation
*Instructions: Fill in after recording your real MISS vs HIT times above.*
> `[PLACEHOLDER: Write one sentence comparing your average HIT response time to your average MISS response time, noting how serving from RAM avoids MongoDB query/serialization latency.]`

---

## 14. Scaling Analysis (3 Backend Instances)
In a horizontally scaled deployment with 3 Node.js backend instances behind a load balancer, both `node-cache` and Node's `EventEmitter` are isolated to each process's local memory. When an agent hits Instance A to update a hub, Instance A invalidates only its own cache, leaving Instances B and C serving stale hub data until their TTL expires. Similarly, `parcelEvents.emit(...)` only invokes listeners registered inside the same Node process, meaning background jobs cannot be distributed, persisted, or retried if that single instance restarts. Replacing `node-cache` with a shared **Redis** cache and `EventEmitter` with a durable message broker such as **RabbitMQ**, **BullMQ (Redis-backed)**, or **Apache Kafka** ensures consistent cache invalidation and reliable cross-instance background processing.

---

## 15. GitHub Submission Instructions
Repository URL: `https://github.com/Jal9898/itue301-exam-24DCS021-A`

```powershell
cd swiftparcel
git init
git add .
git commit -m "Complete SwiftParcel MERN examination project"
git branch -M main
git remote add origin https://github.com/Jal9898/itue301-exam-24DCS021-A.git
git push -u origin main
```
