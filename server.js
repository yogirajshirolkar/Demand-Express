const express = require('express');
const cors = require('cors');
const { body, validationResult } = require('express-validator');
const Database = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize database
const db = new Database();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Validation middleware
const validateContact = [
  body('name').trim().isLength({ min: 1 }).withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').matches(/^\d{10}$/).withMessage('Phone must be exactly 10 digits')
];

// Routes

// GET /contacts - Fetch all contacts with pagination
app.get('/api/contacts', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const contacts = await db.getContacts(limit, offset);
    const total = await db.getContactCount();
    
    res.json({
      contacts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /contacts - Add new contact
app.post('/api/contacts', validateContact, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone } = req.body;
    
    // Check for duplicate email
    const existing = await db.getContactByEmail(email);
    if (existing) {
      return res.status(400).json({ error: 'Contact with this email already exists' });
    }

    const contactId = await db.addContact(name, email, phone);
    const newContact = await db.getContactById(contactId);
    
    res.status(201).json(newContact);
  } catch (error) {
    console.error('Error adding contact:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /contacts/:id - Remove contact
app.delete('/api/contacts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const contact = await db.getContactById(id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    await db.deleteContact(id);
    res.status(200).json({ message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Start server
app.listen(PORT, () => {
  console.log(`Contact Book server running on port ${PORT}`);
  console.log(`Access the app at http://localhost:${PORT}`);
});