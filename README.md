# EventPass – AI-Powered Event Management and Ticket Booking Platform

AI-powered full-stack event management and ticket booking platform built with the MERN stack, featuring role-based access, secure authentication, and personalized event recommendations.

> **Status:** In Progress (Initial repository setup completed; full documentation and screenshots will be added upon completion.)

## Live & Repository
- **Live URL:** https://eventpass.researchkart.in/
- **GitHub:** https://github.com/ankit485803/eventpass
- **Video Demo:** https://github.com/ankit485803/eventpass

## Tech Stack
- **Frontend:** React.js (Vite)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **AI/ML:** Content-Based Filtering (TF-IDF + Cosine Similarity with popularity-based cold-start fallback)
- **Deployment:** Hostinger

## Core Features (Planned)
- **Role-Based Access Control:** Separate dashboards and backend middleware for **Student**, **Event Organizer**, and **Admin**.
- **Secure Authentication:** Email/password and Google OAuth login (Admin provisioned securely outside public signup).
- **Event & Booking Management:** Create events, browse/book tickets (INR pricing), and send automated booking confirmation emails. *(Payment integration upcoming.)*
- **Personalized Recommendations:** Event suggestions matched to user interests and booking history.

## Project Structure
```text
eventpass/
├── client/     # React frontend
├── server/     # Node.js + Express backend & AI recommender
├── .gitignore
└── README.md
