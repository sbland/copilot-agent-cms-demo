<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# News CMS Project Instructions

This is a full-stack web application for managing news articles with like functionality, built with Next.js 15 and TypeScript.

## Architecture
- **Frontend**: Next.js 15 with App Router and TypeScript
- **Backend**: Next.js API Routes
- **Data Storage**: JSON file-based storage (easily upgradeable to database)
- **Styling**: Modern CSS with responsive design

## Key Features
- Create, read, update, delete (CRUD) operations for articles
- Like functionality for articles
- Responsive design for mobile and desktop
- Real-time updates when articles are modified
- Full TypeScript support

## API Endpoints
- GET /api/articles - Fetch all articles
- GET /api/articles/[id] - Fetch single article
- POST /api/articles - Create new article
- PUT /api/articles/[id] - Update existing article
- DELETE /api/articles/[id] - Delete article
- POST /api/articles/[id]/like - Increment article likes

## Development Guidelines
- Use TypeScript for type safety
- Follow Next.js App Router patterns
- Use React Server Components where appropriate
- Maintain clean, readable code with proper error handling
- Use semantic HTML and accessible design patterns
- Keep components modular and reusable

## File Structure
- `/app` - Next.js App Router pages and API routes
- `/app/api` - API route handlers
- `/lib` - Utility functions and data management
- `/data` - JSON data storage
- `package.json` - Dependencies and scripts
