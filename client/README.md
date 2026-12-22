# 🍽️ Urban Spoon – MERN Stack Restaurant Website

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

A full-stack **MERN (MongoDB, Express.js, React, Node.js)** restaurant web application for **Urban Spoon**, located at 42 Anna Nagar Main Road, Madurai, Tamil Nadu. Built with interactive menu filtering, cart management, table reservation inquiries backed by MongoDB Atlas, a confirmation summary view, and a live admin dashboard.

---

## ✨ Features

- **Home Page:** Responsive hero section, signature dish showcase, culinary highlights, and quick navigation.
- **Interactive Menu & Cart:** Browse dishes by category (Starters, Main Course, and more) with filtering and a dynamic shopping cart (add, update quantity, remove, clear).
- **Contact & Table Inquiry Form:** Restaurant details, opening hours, embedded Google Map, and a reservation inquiry form capturing Name, Phone, Date, Time Slot, Guests, Seating Preference (`AC`, `Non-AC`, `Outdoor`), Occasion, and Special Requests.
- **Confirmation Summary Card:** Displays a clear summary of all submitted reservation details immediately after form submission.
- **Admin Dashboard (`/admin`):** Fetches live table inquiries from MongoDB with quick stats (**Total Inquiries**, **Total Guests**, **AC Seating Requests**) and a structured data table with refresh support.
- **Polished UI/UX:** Active pill-style navigation bar (`Home`, `Menu`, `Contact`, `Admin`), consistent orange/cream theme, smooth hover transitions, and responsive layouts.

---

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite), React Router DOM, Custom CSS
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Deployment:** Vercel (Frontend) & Render (Backend)

---

## 📂 Project Structure

```text
Urban-Spoon--Mern-Stack/
├── client/                  # React + Vite Frontend
│   ├── public/              # Static assets & dish images
│   ├── src/
│   │   ├── AdminPage.jsx    # Live admin dashboard for inquiries
│   │   ├── App.css          # Custom styling & UI effects
│   │   ├── App.jsx          # Routing, navbar, footer & cart state
│   │   ├── ContactPage.jsx  # Contact details, map & inquiry form
│   │   ├── MenuPage.jsx     # Category filter & menu display
│   │   ├── menuData.js      # Menu items data
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── server/                  # Node.js + Express Backend
    ├── models/
    │   └── TableInquiry.js  # Mongoose schema for reservations
    ├── package.json
    └── server.js            # Express server & REST API routes
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check (`Urban Spoon API is running!`) |
| `POST` | `/api/inquiries` | Save a new table inquiry to MongoDB |
| `GET` | `/api/inquiries` | Fetch all table inquiries (newest first) |

---

## ⚙️ Local Setup

### 1. Clone the repository
```bash
git clone [https://github.com/BahmithaBegam/Urban-Spoon--Mern-Stack.git](https://github.com/BahmithaBegam/Urban-Spoon--Mern-Stack.git)
cd Urban-Spoon--Mern-Stack
```

### 2. Backend Setup (`server/`)
```bash
cd server
npm install
```
Configure your `MONGO_URI` and `PORT` environment variables locally in a `.env` file, then start the server:
```bash
node server.js
```

### 3. Frontend Setup (`client/`)
Open a new terminal:
```bash
cd client
npm install
npm run dev
```
Configure `VITE_API_URL` when connecting to a deployed backend URL.

---

## 🚀 Deployment

This project is structured as a monorepo with separate `client/` (Frontend) and `server/` (Backend) directories for smooth cloud deployment.

### Backend (Render)
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `node server.js`
- **Environment Variables:** `MONGO_URI` (MongoDB Atlas connection string), `PORT` (`5000`)
- **Database Access:** Add `0.0.0.0/0` in MongoDB Atlas → Network Access

### Frontend (Vercel)
- **Root Directory:** `client`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:** `VITE_API_URL` (Your live Render backend URL)
- **Routing Fix:** Add a `client/vercel.json` file so refreshing `/menu`, `/contact`, or `/admin` does not return a 404 error

---

## 📸 Screenshots

- **Home Page:** Responsive hero section, signature dish showcase, and culinary highlights

   <img width="1365" height="635" alt="image" src="https://github.com/user-attachments/assets/8c777ea2-14ff-4041-9d42-4469cd748697" />
  
- **Menu & Cart:** Category filtering (Starters, Main Course, etc.) with dynamic cart management

  <img width="1365" height="641" alt="image" src="https://github.com/user-attachments/assets/6e49a35c-2101-4784-9052-1f30232c8833" />

- **Contact & Table Inquiry:** Restaurant address, embedded map, and booking inquiry form

    <img width="1365" height="639" alt="image" src="https://github.com/user-attachments/assets/61d759f8-2300-4fc6-8196-7e8f29ef9e67" />

- **Confirmation Summary:** Instant summary card displaying all submitted booking details

     <img width="673" height="635" alt="image" src="https://github.com/user-attachments/assets/1fca93d2-b397-4dd9-b410-e034cc33b022" />

- **Admin Dashboard:** Live inquiry stats and table fetched from MongoDB Atlas

  <img width="1365" height="619" alt="image" src="https://github.com/user-attachments/assets/fb8081a3-f836-43b9-8945-1d3c0865a368" />


---

## 🔮 Future Enhancements

- **Authentication:** Add JWT/login protection for the `/admin` dashboard
- **Booking Actions:** Allow admins to update reservation status or delete entries
- **Online Orders:** Integrate checkout and payment tracking for cart items
- **Notifications:** Send automated email/SMS confirmations for table bookings

---

## 🤝 Contributing

- **Fork:** Fork the repository to your GitHub account
- **Branch:** Create a feature branch for your changes
- **Commit & Push:** Commit your updates and push to your branch
- **Pull Request:** Open a Pull Request describing your changes

---

## 🌐 Live Demo

- **Frontend (Vercel):** https://urban-spoon-mern-stack.vercel.app
- **Backend API (Render):** https://urban-spoon-mern-stack.onrender.com

## 👩‍💻 Author

- **Name:** Bahmitha Begam K
- **Role:** Computer Science Engineering Undergraduate & Full-Stack Developer
- **GitHub:** https://github.com/BahmithaBegam/Urban-Spoon--Mern-Stack
- **Location:** Madurai, Tamil Nadu, India

---

