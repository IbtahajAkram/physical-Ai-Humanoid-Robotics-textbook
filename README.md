# Physical AI & Humanoid Robotics Textbook

A comprehensive AI-native textbook website for learning Physical AI and Humanoid Robotics, featuring Docusaurus frontend, FastAPI backend, RAG chatbot, and Urdu translation.

## 🚀 Features

- **Interactive Textbook**: 6 chapters covering Physical AI fundamentals
- **RAG Chatbot**: AI assistant that answers questions based on textbook content
- **Personalization**: Content adapts based on user background (robotics/AI experience)
- **Multilingual Support**: Urdu translation with one-click button
- **Authentication**: User signup/signin with background questions
- **Admin Panel**: Chapter management for administrators
- **Modern UI**: Dark/light theme with responsive design

## 🏗️ Architecture

### Frontend (Docusaurus + React)
- **Docusaurus**: Static site generator for documentation
- **React Components**:
  - `ChapterTable`: CRUD operations for chapters
  - `Chatbot`: RAG-powered AI assistant
  - `TranslateButton`: Urdu translation
  - `AuthModal`: Authentication modal
- **Tailwind CSS**: Modern styling
- **TypeScript**: Type safety

### Backend (FastAPI)
- **FastAPI**: High-performance API framework
- **Authentication**: JWT-based auth with Better-Auth integration
- **Database**: Neon Postgres for user data
- **Vector Search**: Qdrant for semantic search
- **AI Models**: OpenAI GPT-4, Claude 3, Gemini 1.5 Pro
- **Translation**: OpenAI/Google Translate API

## 📋 Prerequisites

- Node.js 20+
- Python 3.8+
- PostgreSQL (Neon recommended)
- Qdrant vector database
- OpenAI API key
- Google AI API key (optional)

## 🛠️ Local Development

### 1. Clone and Setup

```bash
git clone <your-repo-url>
cd physical-book
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
cp .env.example .env
# Edit .env with your API keys and database URLs

# Initialize database
python -c "from database import init_db; init_db()"

# Run backend
python main.py
```

### 3. Frontend Setup

```bash
cd frontend/physical-ai-textbook

# Install dependencies
npm install

# Start development server
npm start
```

### 4. Environment Variables

Create `.env` files in both frontend and backend directories:

#### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@host:port/database
QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=your-qdrant-api-key
OPENAI_API_KEY=your-openai-api-key
GOOGLE_API_KEY=your-google-api-key
SECRET_KEY=your-jwt-secret-key
```

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8000/api
```

## 🚀 Deployment

### Frontend (GitHub Pages)

1. **Build the site**:
```bash
cd frontend/physical-ai-textbook
npm run build
```

2. **Deploy to GitHub Pages**:
```bash
npm run deploy
```

3. **Or deploy to Vercel**:
```bash
npm install -g vercel
vercel --prod
```

### Backend (Render/Railway)

1. **Create a new web service** on Render/Railway

2. **Set environment variables** in the dashboard:
   - `DATABASE_URL`
   - `QDRANT_URL`
   - `QDRANT_API_KEY`
   - `OPENAI_API_KEY`
   - `GOOGLE_API_KEY`
   - `SECRET_KEY`

3. **Set build command**:
```bash
pip install -r requirements.txt
```

4. **Set start command**:
```bash
python main.py
```

## 📊 API Endpoints

### Authentication
- `POST /api/signup` - User registration
- `POST /api/signin` - User login

### Chapters
- `GET /api/chapters` - Get all chapters
- `GET /api/chapters/{id}` - Get specific chapter
- `POST /api/chapters` - Create chapter (admin)
- `PUT /api/chapters/{id}` - Update chapter (admin)
- `DELETE /api/chapters/{id}` - Delete chapter (admin)

### AI Features
- `POST /api/chat` - RAG chatbot
- `POST /api/translate` - Text translation

### User
- `GET /api/profile` - Get user profile

## 🎯 Usage

### For Students
1. Visit the textbook website
2. Sign up with your background information
3. Navigate through chapters
4. Use the chatbot to ask questions
5. Highlight text for contextual answers
6. Translate content to Urdu

### For Administrators
1. Sign in with admin credentials
2. Access chapter management
3. Add/edit/delete chapters
4. Monitor user interactions

## 🤖 AI Models Supported

- **GPT-4 Turbo**: Default model, excellent reasoning
- **Claude 3 Opus**: Strong in analysis and explanations
- **Gemini 1.5 Pro**: Fast and cost-effective

## 🌐 Multilingual Support

- **Urdu Translation**: Integrated with OpenAI/Google Translate
- **RTL Support**: Proper rendering for Urdu text
- **Cultural Adaptation**: Localized examples and references

## 🔒 Security

- JWT authentication
- Password hashing with bcrypt
- CORS protection
- Input validation
- Rate limiting (recommended for production)

## 📈 Performance

- **Frontend**: Static generation with Docusaurus
- **Backend**: Async FastAPI with optimized queries
- **Database**: Indexed queries with connection pooling
- **AI**: Cached embeddings and responses
- **CDN**: Recommended for static assets

## 🧪 Testing

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend/physical-ai-textbook
npm test
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- Docusaurus team for the excellent documentation framework
- FastAPI for the robust API framework
- OpenAI, Anthropic, and Google for AI models
- Qdrant for vector search capabilities

## 📞 Support

- **Issues**: GitHub Issues
- **Discussions**: GitHub Discussions
- **Email**: [your-email@example.com]

## 🎯 Hackathon Submission

This project is designed for the "Hackathon I: Create a Textbook for Teaching Physical AI & Humanoid Robotics" with the following deliverables:

- ✅ Complete frontend with textbook content
- ✅ Functional RAG chatbot
- ✅ Authentication system
- ✅ Urdu translation feature
- ✅ Personalization based on user background
- ✅ Deployable to GitHub Pages/Vercel
- ✅ Comprehensive documentation

**Demo Video**: Record a 90-second video showcasing all features
**Live URL**: Deployed frontend accessible to judges
**GitHub Repo**: Public repository with all code
