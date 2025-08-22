# Smart Helpdesk with Agentic Triage

A modern helpdesk system with AI-powered ticket triage, automatic classification, and intelligent routing. Built with MERN stack and featuring an agentic workflow that can auto-resolve tickets or assign them to human agents.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   MongoDB       │
│   (React)       │◄──►│   (Node.js)     │◄──►│   (Atlas)       │
│                 │    │                 │    │                 │
│ • Auth UI       │    │ • REST API      │    │ • Users         │
│ • Ticket Mgmt   │    │ • Agentic Logic │    │ • Tickets       │
│ • KB Editor     │    │ • Rate Limiting │    │ • Articles      │
│ • Admin Panel   │    │ • Audit Logging │    │ • Suggestions   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Key Features

- **🔐 Role-based Authentication** (Admin/Agent/User)
- **🤖 AI-Powered Triage** with automatic classification
- **📚 Knowledge Base Management** with search
- **📊 Audit Trail** with traceable actions
- **⚡ Auto-resolution** for high-confidence tickets
- **👥 Human Assignment** for complex cases
- **🛡️ Security** with rate limiting and validation

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)

### Option 1: Docker (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd smart-helpdesk

# Start all services
docker-compose up --build

# Seed the database
docker-compose exec backend npm run seed
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

### Option 2: Local Development

```bash
# Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev

# Frontend setup (new terminal)
cd frontend
npm install
cp .env.example .env
npm run dev
```

## 🔑 Default Credentials

After seeding, you can login with:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@helpdesk.com | password123 |
| Agent | agent@helpdesk.com | password123 |
| User | john@example.com | password123 |

## 🤖 Agentic Workflow

The system automatically processes new tickets through this workflow:

1. **📝 Ticket Creation** → User submits ticket
2. **🏷️ Classification** → AI classifies as billing/tech/shipping/other
3. **🔍 KB Retrieval** → Searches relevant knowledge base articles
4. **✍️ Draft Reply** → Generates suggested response with citations
5. **🎯 Decision** → Auto-resolve or assign to human based on confidence
6. **📋 Audit Log** → Records all actions with trace ID

### Configuration

Admins can configure:
- **Auto-close enabled/disabled**
- **Confidence threshold** (0.0-1.0)
- **SLA hours** for response time

## 📚 Knowledge Base

The KB system supports:
- **CRUD operations** for articles
- **Tag-based organization**
- **Search functionality**
- **Publish/draft status**

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Test Coverage
- ✅ Authentication flows
- ✅ Ticket lifecycle
- ✅ Agentic triage workflow
- ✅ KB search and management
- ✅ Role-based access control

## 🔧 Environment Variables

### Backend (.env)
```env
MONGO_URL=mongodb://localhost:27017/helpdesk
JWT_SECRET=your-secret-key
PORT=3000
STUB_MODE=true
AUTO_CLOSE_ENABLED=true
CONFIDENCE_THRESHOLD=0.78
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:3000
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Tickets
- `POST /api/tickets` - Create ticket (triggers triage)
- `GET /api/tickets` - List tickets
- `GET /api/tickets/:id` - Get ticket details
- `POST /api/tickets/:id/reply` - Agent reply
- `POST /api/tickets/:id/assign` - Assign ticket

### Knowledge Base
- `GET /api/kb?query=...` - Search articles
- `POST /api/kb` - Create article (admin)
- `PUT /api/kb/:id` - Update article (admin)
- `DELETE /api/kb/:id` - Delete article (admin)

### Agent
- `POST /api/agent/triage` - Manual triage trigger
- `GET /api/agent/suggestion/:ticketId` - Get AI suggestion

### Configuration
- `GET /api/config` - Get settings
- `PUT /api/config` - Update settings (admin)

## 🛡️ Security Features

- **JWT Authentication** with role-based access
- **Rate Limiting** on auth and ticket creation
- **Input Validation** with Joi schemas
- **CORS Protection** configured
- **Audit Logging** for all actions

## 📈 Monitoring & Observability

- **Health Check** endpoints (`/healthz`, `/readyz`)
- **Structured Logging** with trace IDs
- **Request Logging** middleware
- **Error Handling** with proper status codes

## 🚀 Deployment

### Docker Production
```bash
# Build production images
docker-compose -f docker-compose.prod.yml up --build
```

### Environment Setup
1. Set production environment variables
2. Configure MongoDB Atlas connection
3. Set up reverse proxy (nginx)
4. Configure SSL certificates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📝 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions:
1. Check the documentation
2. Review existing issues
3. Create a new issue with details

---

**Built with ❤️ using React, Node.js, and MongoDB**
