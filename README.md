# Hiresphere

A full-stack job portal web application that connects **Job Seekers** with **Employers**. Job seekers can browse and apply to jobs, while employers can post new openings and manage applications.

## Features

### For Job Seekers
- Register and log in as a Job Seeker
- Browse all available jobs
- View detailed job descriptions
- Apply to jobs with a resume upload
- Track all submitted applications under **My Applications**

### For Employers
- Register and log in as an Employer
- Post new job listings
- View and manage posted jobs under **My Jobs**
- Review applications from candidates

### General
- Secure authentication with role-based access (Job Seeker / Employer)
- Responsive UI built with React
- Toast notifications for actions and errors
- Protected routes for authorized users

## Tech Stack

### Frontend
- **React 18** (with Vite + SWC)
- **React Router DOM** for routing
- **Axios** for API requests
- **React Hot Toast** for notifications
- **React Icons**
- **ESLint** for code linting

### Backend
The frontend expects a REST API at `http://localhost:4000/api/v1` exposing endpoints such as:
- `/user/register`, `/user/login`, `/user/logout`, `/user/getuser`
- `/job/getall`, `/job/:id`, `/job/post`, `/job/getmyjobs`, `/job/update/:id`, `/job/delete/:id`
- `/application/post`, `/application/jobseeker/getall`, `/application/employer/getall`, `/application/delete/:id`

A typical implementation uses **Node.js + Express + MongoDB (Mongoose)** with JWT-based authentication and cookie sessions.

## Project Structure

```
Hiresphere/
├── frontend/                 # React + Vite client
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Application/  # Apply & MyApplications
│   │   │   ├── Auth/         # Login & Register
│   │   │   ├── Home/         # Landing page
│   │   │   ├── Job/          # Jobs, JobDetails, PostJob, MyJobs
│   │   │   ├── Layout/       # Navbar & Footer
│   │   │   └── NotFound/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env
└── backend/                  # REST API server
```

## Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)
- A running backend instance on port `4000` (see the API contract above)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Hiresphere
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../backend
   npm install
   ```

### Environment Variables

Create a `.env` file inside the `frontend/` directory:

```env
VITE_API_URL=http://localhost:4000/api/v1
```

Create a `.env` file inside the `backend/` directory with values such as:

```env
PORT=4000
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET_KEY=<your-jwt-secret>
JWT_EXPIRE=7d
COOKIE_EXPIRE=7
FRONTEND_URL=http://localhost:5173
```

### Running the App

Start the backend (from `backend/`):

```bash
npm run dev
```

Start the frontend (from `frontend/`):

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

### Build for Production

```bash
cd frontend
npm run build
npm run preview
```

## Available Scripts (Frontend)

| Script            | Description                                  |
|-------------------|----------------------------------------------|
| `npm run dev`     | Start the Vite dev server                    |
| `npm run build`   | Build the production bundle                  |
| `npm run preview` | Preview the production build locally         |
| `npm run lint`    | Run ESLint across `.js` / `.jsx` files       |

## Routes

| Path                  | Description                          | Access          |
|-----------------------|--------------------------------------|-----------------|
| `/`                   | Home / landing page                  | Public          |
| `/login`              | User login                           | Public          |
| `/register`           | User registration                    | Public          |
| `/job/getall`         | Browse all jobs                      | Authenticated   |
| `/job/:id`            | View job details                     | Authenticated   |
| `/application/:id`    | Apply for a job                      | Job Seeker      |
| `/applications/me`    | View own applications                | Authenticated   |
| `/job/post`           | Post a new job                       | Employer        |
| `/job/me`             | Manage posted jobs                   | Employer        |
| `*`                   | 404 Not Found                        | Public          |

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

## License

This project is open source. Add a license of your choice (e.g., MIT) by including a `LICENSE` file at the project root.

## Author

Built with care by the AKASH AND HEMISPHERE TEAM.
