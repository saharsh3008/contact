# Contact Form

A full-stack contact form application with React frontend and Node.js/Express backend. Built with a focus on modern aesthetics, real-time validation, and type safety.

## Project Structure

```
contact-form/
├── client/   (React + Vite + TypeScript)
├── server/   (Express + Node.js)
└── README.md
```

## How to Run

### Backend

1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (runs on port 5000):
   ```bash
   npm run dev
   ```
   or
   ```bash
   npm start
   ```

### Frontend

1. Navigate to the client directory (in a new terminal):
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the URL shown in the terminal (usually http://localhost:5173).

## Features

- **Guest Submission**: Public form to submit contact requests.
- **Admin Dashboard**: View all submissions at `/admin`.
- **Validation**:
  - **Real-time**: Immediate feedback as you type (after first blur).
  - Name: min 2 chars.
  - Email: valid format (regex).
  - Subject: from predefined list.
  - Message: min 10 chars, includes character counter.
  - Validated on both client and server.
- **Persistence**: Submissions are stored in `server/data.json`.
- **Design**: Modern dark mode aesthetic with glassmorphism effects.
- **Admin Features**: Delete submissions, view timestamps.
- **Tech Stack**: React, TypeScript, Vite, Express, Node.js.

## Time Spent

Approximately 45 minutes including setup, implementation, styling, and bonus features.

## Future Improvements

1. **Database**: Switch from `data.json` to a real database like SQLite or PostgreSQL for better scalability and data integrity.
2. **Authentication**: Implement login for the Admin Dashboard to protect user data (e.g., JWT or session-based).
3. **Security**: Add rate limiting to the API to prevent spam, and sanitize inputs more thoroughly. CSRF protection would also be beneficial.
4. **Testing**: Add unit tests (Jest/Vitest) for validation logic and interaction tests (React Testing Library).
5. **Notifications**: Integrate an email service (like SendGrid or Nodemailer) to notify admins of new messages immediately.
6. **Accessibility**: Ensure full WCAG compliance, particularly for screen readers and keyboard navigation (though basic structure is semantic).
