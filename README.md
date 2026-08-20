# MedCare Plus — Hospital Appointment System (MERN)

**Course:** ITUE301 — Advanced Web Development Frameworks  
**Tech Stack:** React + Express.js + MongoDB (Mongoose)  
**Examination Set:** SET A — Hospital Appointment System  

---

## 1. Project Name
**MedCare Plus — Hospital Appointment System**

A full-stack hospital management web application enabling patients to browse specialist doctors, book appointments with real-time state tracking, and manage consultation records with robust Mongoose schemas and REST APIs.

---

## 2. Frontend Setup and Run Command
Built using **React** with **Vite** and **React Router DOM**.

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install all dependencies
npm install

# 3. Start the frontend development server
npm run dev
```
The frontend application will be live at: **`http://localhost:3000`**

---

## 3. Backend Setup and Run Command
Built using **Node.js**, **Express.js**, **CORS**, and custom logging/error-handling middleware.

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Install all dependencies
npm install

# 3. Start the Express server
node server.js
# (or use: npm start)
```
The Express backend server runs on: **`http://localhost:5000`**

### REST API Endpoints:
- `GET /api/v1/appointments` — Return all appointments (Status: `200 OK`)
- `POST /api/v1/appointments` — Create a new appointment (Status: `201 Created`)
- `GET /api/v1/doctors` — Return list of doctors (Status: `200 OK`)
- `GET /api/v1/error-test` — Global error handler test endpoint (Status: `500`)

---

## 4. MongoDB Setup
The database layer uses **Mongoose** with schemas for `Patient`, `Doctor`, and `Appointment` featuring references (`ObjectId` + `ref`), enum restrictions, and length constraints.

1. Ensure MongoDB is running locally at `mongodb://127.0.0.1:27017` or provide a MongoDB Atlas cluster URI in `.env`.
2. Run the Task 5 verification and schema validation demonstration script:
```bash
cd backend
node test-mongoose.js
# (or use: npm run test:db)
```
This script demonstrates:
- Document creation for Patient, Doctor, and referenced Appointment.
- Schema population using Mongoose references.
- Purposefully triggered validation errors (invalid bloodGroup, invalid status enum, reason > 300 chars, missing required fields) and returns clean, human-readable error JSON.

---

## 5. Required Environment Variables
Create a `.env` file in the `backend/` directory based on `.env.example`:

```env
# Server Port
PORT=5000

# MongoDB Connection String (Local MongoDB or Atlas URI)
MONGO_URI=mongodb://127.0.0.1:27017/medcare_db
```
*(Note: `.env` is ignored by `.gitignore` to prevent sensitive credentials from being committed).*

---

## 📁 Repository Structure

```
itue301-exam-[your-roll-number]-[batch]/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppointmentCard.jsx    # Task 1: Reusable card with 5 props & dynamic status classes
│   │   │   └── Navbar.jsx             # Task 2: React Router navigation links (SPA)
│   │   ├── pages/
│   │   │   ├── HomePage.jsx           # Task 1: Pass props to render sample AppointmentCards
│   │   │   ├── DoctorsPage.jsx        # Task 4: API fetch (GET /api/v1/doctors) with data/loading/error
│   │   │   └── BookingPage.jsx        # Task 2: Multi-state form with real-time state preview
│   │   ├── App.jsx                    # Task 2: React Router setup (/, /doctors, /booking)
│   │   ├── main.jsx                   # React 18 createRoot entry
│   │   └── index.css                  # Modern styling & status badge classes
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── models/
│   │   ├── Patient.js                 # Task 5: Patient schema (name, email, phone, bloodGroup enum, age)
│   │   ├── Doctor.js                  # Task 5: Doctor schema (name, email, specialisation, available)
│   │   └── Appointment.js             # Task 5: Appointment schema (patientId, doctorId refs, date, timeSlot, status enum, reason max 300)
│   ├── middleware/
│   │   ├── requestLogger.js           # Task 3: Global request logger [METHOD] [PATH] [TIMESTAMP]
│   │   └── errorHandler.js            # Task 3: Global structured error handler (HTTP 500 JSON)
│   ├── routes/
│   │   └── appointments.js            # Task 3: REST routes (GET/POST /appointments, GET /doctors)
│   ├── server.js                      # Task 3 & 5: Express server with CORS & Mongoose connection
│   ├── test-mongoose.js               # Task 5: Standalone verification & validation error demonstration script
│   ├── .env                           # Local environment variables
│   └── package.json
├── .env.example                       # Template for environment variables
├── .gitignore                         # Git ignore file
└── README.md                          # Project documentation and viva guide
```

---

## 🎓 Task-by-Task Implementation Summary for Viva

### **Task 1 — React Component Architecture (4 Marks)**
- **File:** `frontend/src/components/AppointmentCard.jsx`
- **Props accepted:** `patientName`, `doctorName`, `date`, `timeSlot`, `status`.
- **Status styling:** Uses dynamic class `status-${status.toLowerCase()}` matching `.status-confirmed` (green), `.status-pending` (yellow), and `.status-cancelled` (red).
- **Parent rendering:** `HomePage.jsx` passes an array of appointment objects via props to render multiple cards.

### **Task 2 — React Routing & State Management (4 Marks)**
- **Files:** `frontend/src/App.jsx`, `frontend/src/components/Navbar.jsx`, `frontend/src/pages/BookingPage.jsx`
- **Routing:** `<BrowserRouter>`, `<Routes>`, and `<Route>` for `/`, `/doctors`, `/booking`.
- **SPA Navigation:** `<Navbar>` uses `<Link to="...">` to prevent full-page browser reloads.
- **State Management:** `BookingPage.jsx` uses `useState` with multiple meaningful states (`formData` and `selectedDoctor`).
- **Live Preview:** Displays the entered patient name and selected doctor in real-time as the user types.

### **Task 3 — Express REST API + Middleware (4 Marks)**
- **Files:** `backend/middleware/requestLogger.js`, `backend/middleware/errorHandler.js`, `backend/routes/appointments.js`, `backend/server.js`
- **Request Logger:** Global middleware logging `[METHOD] [PATH] [TIMESTAMP]`.
- **Error Handler:** 4-parameter `(err, req, res, next)` global middleware positioned last, returning structured `{ success: false, message: "..." }` with status `500`.
- **Status Codes:** `200` for GET, `201` for POST, `500` for unhandled errors.

### **Task 4 — REST API Consumption in React (4 Marks)**
- **File:** `frontend/src/pages/DoctorsPage.jsx`
- **Data Fetching:** Calls `GET http://localhost:5000/api/v1/doctors` inside `useEffect(..., [])` on component mount.
- **3 States Maintained:** `data`, `loading` (spinner), and `error` (user-friendly retry message).
- **Dynamic Render:** Displays `name`, `specialisation`, and `available` badge from API data.

### **Task 5 — MongoDB + Mongoose Schema Design & Validation (4 Marks)**
- **Files:** `backend/models/Patient.js`, `backend/models/Doctor.js`, `backend/models/Appointment.js`, `backend/test-mongoose.js`
- **References:** `patientId` (ref `Patient`) and `doctorId` (ref `Doctor`).
- **Enums & Rules:** `bloodGroup` enum, `status` enum, `reason` maxlength 300.
- **Error formatting:** `formatMongooseError` converts raw Mongoose validation errors into clean, readable JSON error messages.

---

## 📷 Report / Evidence Screenshots Guide
For the PDF report `[RollNo]_SetA_Report.pdf`:
1. **Screenshot 1 — React Application:** Open `http://localhost:3000` showing HomePage cards or BookingPage live state preview.
2. **Screenshot 2 — REST API:** Open Postman / Thunder Client / Browser showing a `GET /api/v1/appointments` or `GET /api/v1/doctors` `200 OK` response.
3. **Screenshot 3 — MongoDB:** Run `node test-mongoose.js` and show the terminal output or MongoDB Compass / Atlas with the documents created.
