Contact Book Web Application
A responsive full-stack web application for managing contacts with a Node.js/Express backend and vanilla JavaScript frontend.

Features
Frontend
Responsive Design: Works seamlessly on desktop, tablet, and mobile devices
Modern UI: Clean, intuitive interface with smooth animations
Real-time Validation: Instant feedback on form inputs
Interactive Contact List: Easy-to-read contact cards with delete functionality
Pagination: Efficient browsing of large contact lists
Loading States: Visual feedback during API operations
Backend API
RESTful Endpoints: Clean API design following REST principles
Input Validation: Server-side validation using express-validator
Error Handling: Comprehensive error responses
CORS Support: Cross-origin resource sharing enabled
Pagination Support: Efficient data retrieval with pagination
Database
SQLite Database: Lightweight, file-based database
Data Persistence: All contacts stored permanently
Indexed Queries: Optimized database queries
Duplicate Prevention: Prevents duplicate email addresses
API Endpoints
Method	Endpoint	Description
GET	/api/contacts	Fetch all contacts (paginated)
POST	/api/contacts	Add new contact
DELETE	/api/contacts/:id	Delete contact by ID
GET	/api/health	Health check endpoint
Query Parameters
page (optional): Page number for pagination (default: 1)
limit (optional): Number of contacts per page (default: 10)
Installation & Setup
Prerequisites
Node.js (v14 or higher)
npm (Node Package Manager)
Step 1: Clone Repository
bash
git clone <repository-url>
cd contact-book
Step 2: Install Dependencies
bash
npm install
Step 3: Start the Server
bash
# Development mode (with nodemon for auto-restart)
npm run dev

# Production mode
npm start
Step 4: Access the Application
Open your browser and navigate to:

http://localhost:3000
Project Structure
contact-book/
├── server.js              # Main Express server
├── database.js            # SQLite database handler
├── package.json           # Project dependencies
├── contacts.db           # SQLite database file (created automatically)
├── public/
│   └── index.html        # Frontend application
└── README.md             # Project documentation
Database Schema
Contacts Table
sql
CREATE TABLE contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
Validation Rules
Frontend Validation
Name: Required, minimum 1 character
Email: Required, valid email format
Phone: Required, exactly 10 digits, numbers only
Backend Validation
Name: Trimmed, minimum 1 character
Email: Valid email format, unique constraint
Phone: Exactly 10 digits pattern matching
Error Handling
Client-Side Errors
Form validation errors displayed inline
Network errors shown as alerts
Loading states for better UX
Server-Side Errors
400: Bad Request (validation errors)
404: Not Found (contact doesn't exist)
500: Internal Server Error (database/server issues)
Features in Detail
Responsive Design
Mobile-first approach
Breakpoints: 768px (tablet), 480px (mobile)
Touch-friendly interface elements
Optimized typography and spacing
Pagination
Server-side pagination for performance
Configurable page size (default: 5 contacts per page)
Navigation controls (Previous/Next + page numbers)
Total count display
Security Features
Input sanitization and validation
SQL injection prevention through parameterized queries
XSS protection through HTML escaping
CORS configuration
Development
Adding New Features
Backend changes go in server.js or database.js
Frontend changes go in public/index.html
Update API documentation in this README
Database Migrations
The database schema is automatically created on first run. For schema changes:

Update the init() method in database.js
Consider data migration scripts for production
Testing the API
Use tools like Postman or curl to test API endpoints:

bash
# Get all contacts
curl http://localhost:3000/api/contacts

# Add a contact
curl -X POST http://localhost:3000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","phone":"1234567890"}'

# Delete a contact
curl -X DELETE http://localhost:3000/api/contacts/1
Production Deployment
Environment Variables
Set these environment variables in production:

PORT: Server port (default: 3000)
NODE_ENV: Set to 'production'
Performance Considerations
Enable gzip compression
Add request rate limiting
Implement database connection pooling for larger datasets
Add database indices for better query performance
Security Enhancements
Add authentication/authorization
Implement HTTPS
Add request validation middleware
Set up proper CORS policies
Contributing
Fork the repository
Create a feature branch
Make your changes
Test thoroughly
Submit a pull request
License
This project is licensed under the MIT License. See the LICENSE file for details.

Troubleshooting
Common Issues
Port already in use: Change the PORT environment variable
Database locked: Ensure only one server instance is running
CORS errors: Check the CORS configuration in server.js
Validation errors: Verify input format matches requirements
Debug Mode
Enable debug logging by adding console.log statements or use a debugger.

Future Enhancements
 Search and filter functionality
 Contact categories/groups
 Import/export contacts (CSV)
 Contact photos/avatars
 Advanced validation (phone number format by country)
 Bulk operations (delete multiple contacts)
 Contact history/audit log
 Real-time updates using WebSocket
