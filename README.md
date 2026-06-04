# Pet Mini API

A lightweight RESTful API for managing pet information and records.

## Features

- ✨ Create, read, update, and delete pet records
- 🏥 Track pet health and medical history
- 👤 User authentication and authorization
- 📱 Mobile-friendly responses
- 🔒 Secure API with JWT authentication
- 📚 Comprehensive API documentation

## Tech Stack

- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi
- **Testing**: Jest & Supertest

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Setup

```bash
# Clone the repository
git clone https://github.com/why55693/pet-mini-api.git
cd pet-mini-api

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start the server
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Pets
- `GET /api/pets` - Get all pets
- `GET /api/pets/:id` - Get pet by ID
- `POST /api/pets` - Create a new pet
- `PUT /api/pets/:id` - Update a pet
- `DELETE /api/pets/:id` - Delete a pet

### Health Records
- `GET /api/pets/:petId/health` - Get health records
- `POST /api/pets/:petId/health` - Add health record
- `DELETE /api/pets/:petId/health/:recordId` - Delete health record

## Environment Variables

Create a `.env` file in the root directory:

```
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/pet-mini-api
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
```

## Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## Project Structure

```
.
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   ├── validators/      # Input validation
│   └── app.js           # Express app setup
├── tests/               # Test files
├── .env.example         # Example environment variables
├── .gitignore          # Git ignore file
├── package.json        # Project dependencies
└── server.js           # Entry point
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - See LICENSE file for details

## Author

why55693
