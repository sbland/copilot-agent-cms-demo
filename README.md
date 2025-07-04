# 📰 News CMS Application

A modern, full-stack Content Management System for news articles built with **Next.js 15** and **TypeScript**. Features include creating, editing, deleting articles, and a like system for user engagement.

## ✨ Features

- **Article Management**: Create, read, update, and delete news articles
- **Like System**: Users can like articles to show engagement
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Changes are reflected immediately across the interface
- **Clean UI**: Modern, intuitive interface with smooth animations
- **TypeScript**: Full type safety across the application
- **Next.js 15**: Latest version with App Router

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd copilot-agent-mode-web
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Production Build

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
copilot-agent-mode-web/
├── app/                       # Next.js App Router
│   ├── api/                  # API routes
│   │   └── articles/         # Articles CRUD endpoints
│   ├── globals.css           # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage component
├── lib/                      # Utility functions
│   └── data.ts              # Data management utilities
├── data/                     # JSON data storage
├── public/                   # Static assets
└── package.json             # Dependencies and scripts
```

## 🔧 API Endpoints

- `GET /api/articles` - Fetch all articles
- `GET /api/articles/[id]` - Fetch a specific article
- `POST /api/articles` - Create a new article
- `PUT /api/articles/[id]` - Update an existing article
- `DELETE /api/articles/[id]` - Delete an article
- `POST /api/articles/[id]/like` - Like an article

## 🎨 Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Backend**: Next.js API Routes
- **Data Storage**: JSON file-based (easily upgradeable to database)
- **Styling**: CSS Modules, Modern CSS
- **Development**: ESLint, TypeScript

## 📱 Usage

1. **Creating Articles**: Click the "Create Article" button to add new content
2. **Editing**: Use the "Edit" button on any article card to modify content
3. **Liking**: Click the 👍 button to like articles
4. **Deleting**: Use the "Delete" button to remove articles (with confirmation)

## 🔄 Development

The application uses Vite for fast development and hot module replacement. The backend API serves data from a JSON file, making it easy to start development without database setup.

## 🚀 Deployment

For production deployment:

1. Build the frontend:
```bash
npm run build
```

2. Serve the built files and run the backend server
3. Consider upgrading to a proper database (PostgreSQL, MongoDB, etc.)

## 🌐 Deploy to Netlify

### Method 1: Direct Git Deployment (Recommended)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub account and select your repository
   - Netlify will automatically detect the build settings from `netlify.toml`

3. **Deploy**:
   - Click "Deploy site"
   - Your site will be live in a few minutes!

### Method 2: Manual Deployment

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Drag and drop the `out` folder to the deployment area

### Build Configuration

The project is pre-configured for Netlify with:
- `netlify.toml` - Build and redirect configuration
- Netlify Functions for API endpoints
- Static export configuration in `next.config.js`
- CORS headers in `public/_headers`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
