# NGO Portal

A full-stack NGO Management System built using React, Node.js, Express.js, SQLite, Tailwind CSS, and Context API.

## Features

### Volunteer Management
- Register volunteers
- View volunteer list

### Event Management
- Create events
- View events
- Update events
- Delete events

### Dashboard
- View total volunteers
- View total events

### State Management
- React Context API

## Technologies Used

### Frontend
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Database
- SQLite

## Project Structure

```
backend
├── database.db
├── db.js
└── server.js

frontend
├── src
│   ├── App.tsx
│   ├── Dashboard.tsx
│   ├── EventList.tsx
│   ├── VolunteerList.tsx
│   ├── main.tsx
│   └── context
│       └── NGOContext.tsx
├── package.json
└── README.md
```

## Installation

### Backend

```bash
cd backend
npm install
node server.js
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Volunteers

- GET /volunteers
- POST /volunteers

### Events

- GET /events
- POST /events
- PUT /events/:id
- DELETE /events/:id

### Dashboard

- GET /dashboard

## Author

Punnya S Nair