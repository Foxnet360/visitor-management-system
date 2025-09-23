# Visitor Management System

## Project Description
A web-based system for managing visitor check-ins and tracking visits. The system includes a backend API for handling visitor data and visit logs, along with frontend pages for check-in, management, and reporting.

## Technology Stack
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Frontend**: HTML, CSS (Tailwind CSS), JavaScript

## Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- A web browser

## Installation

### 1. Database Setup
- Create a MySQL database named `visitor_management`.
- Run the provided `setup.sql` script to create the necessary tables:
  ```sql
  -- Execute setup.sql in your MySQL client
  ```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Backend
```bash
npm start
```
The server will start on port 3000 (or the port specified in the environment variable `PORT`).

## Usage
- **Check-In Page**: Open `index.html` in your web browser to access the visitor check-in interface.
- **Management Page**: Open `manage.html` to manage visitors and visits.
- **Reports Page**: Open `reports.html` to view visit reports.

The backend API endpoints are available at `http://localhost:3000/api/`:
- `/api/visitors` - Manage visitor records
- `/api/visits` - Handle visit check-ins and check-outs
- `/api/reports` - Generate visit reports

## Additional Notes
- Update the database configuration in `config/db.js` if your MySQL credentials differ from the defaults (host: localhost, user: root, password: empty).
- Ensure the MySQL server is running before starting the application.
- The frontend pages are static HTML files and can be opened directly in a browser, but they communicate with the backend API for data operations.
