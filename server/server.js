import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import process from 'process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Data file path
const dataFile = path.join(__dirname, 'data', 'articles.json');

// Initialize data file if it doesn't exist
async function initializeDataFile() {
  try {
    await fs.access(dataFile);
  } catch {
    // File doesn't exist, create it with sample data
    await fs.mkdir(path.dirname(dataFile), { recursive: true });
    const sampleData = {
      articles: [
        {
          id: 1,
          title: "Welcome to Our CMS",
          content: "This is a sample news article. You can create, edit, and manage articles through this simple CMS interface.",
          author: "Admin",
          createdAt: new Date().toISOString(),
          likes: 5
        },
        {
          id: 2,
          title: "Getting Started with React",
          content: "React is a powerful JavaScript library for building user interfaces. This article covers the basics of getting started with React development.",
          author: "Tech Writer",
          createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
          likes: 12
        }
      ]
    };
    await fs.writeFile(dataFile, JSON.stringify(sampleData, null, 2));
  }
}

// Helper function to read data
async function readData() {
  try {
    const data = await fs.readFile(dataFile, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data:', error);
    return { articles: [] };
  }
}

// Helper function to write data
async function writeData(data) {
  try {
    await fs.writeFile(dataFile, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error writing data:', error);
  }
}

// Routes

// Get all articles
app.get('/api/articles', async (req, res) => {
  try {
    const data = await readData();
    res.json(data.articles);
  } catch {
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

// Get single article
app.get('/api/articles/:id', async (req, res) => {
  try {
    const data = await readData();
    const article = data.articles.find(a => a.id === parseInt(req.params.id));
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    res.json(article);
  } catch {
    res.status(500).json({ error: 'Failed to fetch article' });
  }
});

// Create new article
app.post('/api/articles', async (req, res) => {
  try {
    const { title, content, author } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const data = await readData();
    const newArticle = {
      id: Math.max(...data.articles.map(a => a.id), 0) + 1,
      title,
      content,
      author: author || 'Anonymous',
      createdAt: new Date().toISOString(),
      likes: 0
    };

    data.articles.push(newArticle);
    await writeData(data);
    res.status(201).json(newArticle);
  } catch {
    res.status(500).json({ error: 'Failed to create article' });
  }
});

// Update article
app.put('/api/articles/:id', async (req, res) => {
  try {
    const { title, content, author } = req.body;
    const data = await readData();
    const articleIndex = data.articles.findIndex(a => a.id === parseInt(req.params.id));

    if (articleIndex === -1) {
      return res.status(404).json({ error: 'Article not found' });
    }

    data.articles[articleIndex] = {
      ...data.articles[articleIndex],
      title: title || data.articles[articleIndex].title,
      content: content || data.articles[articleIndex].content,
      author: author || data.articles[articleIndex].author,
      updatedAt: new Date().toISOString()
    };

    await writeData(data);
    res.json(data.articles[articleIndex]);
  } catch {
    res.status(500).json({ error: 'Failed to update article' });
  }
});

// Delete article
app.delete('/api/articles/:id', async (req, res) => {
  try {
    const data = await readData();
    const articleIndex = data.articles.findIndex(a => a.id === parseInt(req.params.id));

    if (articleIndex === -1) {
      return res.status(404).json({ error: 'Article not found' });
    }

    data.articles.splice(articleIndex, 1);
    await writeData(data);
    res.json({ message: 'Article deleted successfully' });
  } catch {
    res.status(500).json({ error: 'Failed to delete article' });
  }
});

// Like/Unlike article
app.post('/api/articles/:id/like', async (req, res) => {
  try {
    const data = await readData();
    const articleIndex = data.articles.findIndex(a => a.id === parseInt(req.params.id));

    if (articleIndex === -1) {
      return res.status(404).json({ error: 'Article not found' });
    }

    data.articles[articleIndex].likes += 1;
    await writeData(data);
    res.json({ likes: data.articles[articleIndex].likes });
  } catch {
    res.status(500).json({ error: 'Failed to like article' });
  }
});

// Initialize and start server
async function startServer() {
  await initializeDataFile();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
