# Practical Examination Report — Set A
**Course:** ITUE301  
**Project:** SwiftParcel – Courier Booking & Tracking System  
**Roll Number:** `24DCS021`  
**Batch:** `A`  
**GitHub Repository:** https://github.com/Jal9898/itue301-exam-24DCS021-A  
**Export Target Filename:** `24DCS021_SetA_Report.pdf`

---

## Screenshot 1: MyParcels Page with ParcelCards and Status Filter
*(Paste screenshot of `http://localhost:5173/my-parcels` showing multiple `ParcelCard` components, status badges, EXPRESS tag, Cancel button on `booked` parcel, and active status filter bar.)*

> **[INSERT SCREENSHOT 1 HERE]**

---

## Screenshot 2: POST Parcel Returning 201 Created
*(Paste Postman screenshot showing `POST http://localhost:5000/api/v1/parcels` returning HTTP `201 Created` with generated `SP...` `trackingId` and server-calculated `charge`.)*

> **[INSERT SCREENSHOT 2 HERE]**

---

## Screenshot 3: A 400 or 409 Error Response
*(Paste Postman screenshot showing `400 Bad Request` for invalid parcel weight / non-operational hub / skipped status transition, OR `409 Conflict` for duplicate email registration.)*

> **[INSERT SCREENSHOT 3 HERE]**

---

## Screenshot 4: Vite Production Build Output Showing AgentPanel Separate Chunk
*(Paste terminal screenshot of `npm run build` in `swiftparcel/frontend` showing `dist/assets/AgentPanel-<hash>.js` as a separate chunk from `index-<hash>.js`.)*

> **[INSERT SCREENSHOT 4 HERE]**

---

## Screenshot 5: Browser Network Tab Showing Lazy-Loaded Chunk (Under Slow 3G)
*(Paste Chrome DevTools -> Network -> JS filter (throttling set to **Slow 3G**) screenshot when navigating to `/agent` as an agent, showing `AgentPanel-*.js` loaded dynamically on demand.)*

> **[INSERT SCREENSHOT 5 HERE]**

---

## Screenshot 6: `X-Cache` MISS and HIT Headers
*(Paste Postman or DevTools Headers screenshot comparing first `GET /api/v1/hubs` response with `X-Cache: MISS` and second response within 60s with `X-Cache: HIT`.)*

> **[INSERT SCREENSHOT 6 HERE]**

---

## Screenshot 7: Backend Console Log Showing POST Response Before NOTIFY Done
*(Paste backend terminal screenshot after `POST /api/v1/parcels` showing `[API] ... POST /api/v1/parcels -> 201` / `[REQ] ... -> 201` and `[NOTIFY] start` occurring ~2 seconds before `[NOTIFY] done`.)*

> **[INSERT SCREENSHOT 7 HERE]**

---

## Screenshot 8: MongoDB Saved Parcel Document
*(Paste MongoDB Compass or `mongosh` screenshot showing the `parcels` collection document with `trackingId`, `customerId`, `originHubId`, `charge`, `status`, and timestamps.)*

> **[INSERT SCREENSHOT 8 HERE]**

---

## Observations & Viva Notes
- **Richardson Maturity Model Level:** Level 2 (resource URIs + HTTP verbs `GET`/`POST`/`PATCH` + proper HTTP status codes `200`, `201`, `400`, `401`, `403`, `404`, `409`).
- **Cache Measurements:** *(Copy your actual MISS/HIT table from `README.md` here before exporting to PDF.)*
- **Bundle Size Comparison:** *(Copy your actual `npm run build` sizes from `README.md` here before exporting to PDF.)*
- **Scaling Note (3 Instances):** Local `node-cache` and `EventEmitter` are process-local; across 3 instances, Redis should replace `node-cache` and a message broker (RabbitMQ/BullMQ/Kafka) should replace `EventEmitter`.
