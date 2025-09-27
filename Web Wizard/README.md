# EventHub - Event Registration System with Limited Capacity

A comprehensive MERN stack application for managing event registrations with capacity limits, waiting lists, and role-based access control.

## Team - BINARY DUO
## Team Mate - Shreya Garasia, Pranchi Sanghvi
## WORK : FRONTED = Shreya Garasia, Pranchi Sanghvi || BACKEND = Shreya Garasia, Pranchi Sanghvi
          
## 🚀 Features

### Core Functionality
- **Event Management**: Create, view, and manage events with capacity limits
- **Registration System**: Students can register for events until capacity is reached
- **Waiting List**: Automatic waitlist management when events are full
- **Role-based Access**: Separate dashboards for students and administrators
- **Real-time Capacity Tracking**: Visual indicators for event availability

### User Roles
- **Students**: Register for events, view registrations, cancel bookings
- **Administrators**: Create events, view participants, manage registrations

### UI/UX Features
- **Colorful Design**: Modern gradient-based UI with intuitive navigation
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Interactive Elements**: Hover effects, loading states, and smooth transitions
- **Visual Feedback**: Progress bars, status indicators, and capacity meters

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - User interface library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Custom styling with modern features

## 📁 Project Structure

```
EventHub/
├── backend/
│   ├── models/
│   │   ├── User.js          # User model with authentication
│   │   ├── Event.js         # Event model with capacity tracking
│   │   └── Registration.js  # Registration model with waitlist
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── events.js        # Event management routes
│   │   └── registrations.js # Registration handling routes
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── server.js            # Express server setup
│   ├── package.json         # Backend dependencies
│   └── .env                 # Environment variables
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js    # Navigation component
    │   ├── pages/
    │   │   ├── Home.js      # Landing page with events
    │   │   ├── Login.js     # User login page
    │   │   ├── Register.js  # User registration page
    │   │   ├── StudentDashboard.js # Student dashboard
    │   │   ├── AdminDashboard.js   # Admin dashboard
    │   │   ├── EventDetails.js     # Event details and registration
    │   │   └── CreateEvent.js     # Event creation form
    │   ├── services/
    │   │   └── api.js       # API service functions
    │   ├── utils/
    │   │   └── AuthContext.js # Authentication context
    │   ├── App.js           # Main React component
    │   ├── App.css          # Global styles
    │   └── index.js         # React entry point
    └── package.json         # Frontend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd EventHub
```

2. **Backend Setup**
```bash
cd backend
npm install
```

3. **Environment Configuration**
Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/event-registration
JWT_SECRET=your-super-secret-jwt-key
PORT=5000
NODE_ENV=development
```

4. **Frontend Setup**
```bash
cd ../frontend
npm install
```

5. **Database Setup**
Make sure MongoDB is running on your system, then create an admin user:
```bash
cd backend
node -e "
const mongoose = require('mongoose');
const User = require('./models/User');
mongoose.connect('mongodb://localhost:27017/event-registration').then(async () => {
  const admin = new User({
    name: 'Admin',
    email: 'admin@university.edu',
    password: 'admin123',
    role: 'admin'
  });
  await admin.save();
  console.log('Admin user created');
  process.exit();
});
"
```

## 🔧 Running the Application

1. **Start the Backend Server**
```bash
cd backend
npm run dev
```
The server will start on `http://localhost:5000`

2. **Start the Frontend Application**
```bash
cd frontend
npm start
```
The application will open at `http://localhost:3000`

## 👥 Usage

### For Students
1. **Register/Login**: Create a student account or login
2. **Browse Events**: View all available events on the home page
3. **Register**: Click "Register" on events you're interested in
4. **Manage Registrations**: View and cancel your registrations in the dashboard
5. **Waitlist**: Get added to waitlist when events are full

### For Administrators
1. **Login**: Use admin credentials (admin@university.edu / admin123)
2. **Create Events**: Use the "Create Event" feature to add new events
3. **Manage Events**: View all your events and their registration status
4. **View Participants**: See registered students and waitlisted users
5. **Monitor Capacity**: Track event capacity and registration progress

## 🎨 Design Features

### Color Scheme
- **Primary Gradient**: Purple to blue (`#667eea` to `#764ba2`)
- **Success**: Green gradient (`#28a745` to `#20c997`)
- **Warning**: Orange/yellow (`#ffc107`)
- **Danger**: Red (`#dc3545`)
- **Secondary**: Pink to red gradient (`#f093fb` to `#f5576c`)

### Visual Elements
- **Event Cards**: Hover effects with colorful category indicators
- **Progress Bars**: Visual capacity indicators with color coding
- **Loading States**: Animated spinners for better UX
- **Responsive Design**: Mobile-first approach with breakpoints

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- Tokens are stored in localStorage
- Automatic token validation on page refresh
- Role-based route protection
- Secure password hashing with bcrypt

## 📊 Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: 'student', 'admin'),
  studentId: String (for students),
  createdAt: Date
}
```

### Event Model
```javascript
{
  title: String,
  description: String,
  date: Date,
  time: String,
  location: String,
  capacity: Number,
  registeredCount: Number,
  waitingListCount: Number,
  category: String (enum),
  createdBy: ObjectId (ref: User),
  status: String (enum: 'active', 'cancelled', 'completed'),
  registrationDeadline: Date
}
```

### Registration Model
```javascript
{
  event: ObjectId (ref: Event),
  student: ObjectId (ref: User),
  status: String (enum: 'registered', 'waitlisted', 'cancelled'),
  registrationDate: Date,
  waitlistPosition: Number (for waitlisted users)
}
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create event (admin only)
- `PUT /api/events/:id` - Update event (admin only)
- `DELETE /api/events/:id` - Delete event (admin only)

### Registrations
- `GET /api/registrations/my-registrations` - Get user's registrations
- `POST /api/registrations/register/:eventId` - Register for event
- `DELETE /api/registrations/cancel/:eventId` - Cancel registration
- `GET /api/registrations/event/:eventId` - Get event participants (admin)

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Use process manager like PM2
3. Configure reverse proxy (nginx)

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Serve static files with nginx or similar
3. Configure API proxy to backend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with the MERN stack
- UI inspired by modern web design trends
- Icons from various open-source icon sets
- Gradient designs inspired by contemporary web applications

---

