# QuickDesk - A Simple Help Desk Ticketing System

QuickDesk is a web-based help desk system that allows users to raise support tickets, and support agents to manage and resolve them efficiently. The platform provides an intuitive interface for employees/customers (end users) to submit issues and track their status, while support agents and administrators manage ticket workflows, user roles, and category settings.

## Features

### Authentication & Role System
- User registration and login
- Three roles: end_user, agent, admin
- JWT for secure session handling

### Ticketing Module
**End Users can:**
- Create a ticket (subject, description, category, attachment)
- View status (Open, In Progress, Resolved, Closed)
- Add replies to their own tickets only

**Agents can:**
- View all open tickets
- Assign/update status
- Add internal notes/replies

**Admins can:**
- Manage ticket categories
- Manage user roles and permissions

### Email Notifications
- Send email to users when ticket is created
- Send email when status changes

### Search & Filters
- Filter by ticket status (open/closed)
- View only their own tickets
- Search by category or keyword
- Sort by recent or most active

### Dashboard UI
- Separate views for each role:
  - End User: My Tickets, Create Ticket
  - Agent: All Tickets, Assigned to Me
  - Admin: Manage Users, Manage Categories

### Attachments
- Support file uploads (PDFs, images) while creating tickets

### Comment System
- Timeline-style view of ticket conversation
- Comments linked to the ticket with timestamps and sender info

## Technology Stack

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- Nodemailer for email notifications
- Multer for file uploads

### Frontend
- React with React Router
- Axios for HTTP requests
- CSS for styling

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
```

2. Install backend dependencies:
```bash
npm install
```

3. Install frontend dependencies:
```bash
cd client
npm install
```

4. Create a `.env` file in the root directory with the following variables:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/quickdesk
JWT_SECRET=your_jwt_secret
EMAIL_HOST=smtp.ethereal.email
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
```

5. Start the development server:
```bash
# Start backend server
npm run dev

# Start frontend development server (in a new terminal)
cd client
npm start
```

## Project Structure

```
quickdesk/
├── client/                 # React frontend
│   ├── public/             # Public assets
│   └── src/                # React source code
│       ├── components/     # React components
│       ├── context/        # React context providers
│       ├── services/       # API service files
│       └── App.js          # Main App component
├── config/                 # Configuration files
├── controllers/           # Request handlers
├── middleware/             # Custom middleware
├── models/                 # Mongoose models
├── routes/                 # API routes
├── services/               # Service files (email)
├── .env                    # Environment variables
├── server.js               # Entry point
└── package.json            # Backend dependencies
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/me` - Get current user

### Tickets
- `POST /api/tickets` - Create a new ticket
- `GET /api/tickets` - Get all tickets
- `GET /api/tickets/:id` - Get a specific ticket
- `PUT /api/tickets/:id` - Update a ticket
- `DELETE /api/tickets/:id` - Delete a ticket
- `POST /api/tickets/:id/comments` - Add a comment to a ticket

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create a new category (admin only)
- `PUT /api/categories/:id` - Update a category (admin only)
- `DELETE /api/categories/:id` - Delete a category (admin only)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
