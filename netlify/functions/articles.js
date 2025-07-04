const fs = require('fs').promises
const path = require('path')

// Use a more persistent data location for Netlify
const dataDir = path.join('/tmp', 'cms-data')
const dataFile = path.join(dataDir, 'articles.json')

// Initialize data file if it doesn't exist
async function initializeDataFile() {
  try {
    await fs.access(dataFile)
  } catch {
    await fs.mkdir(dataDir, { recursive: true })
    const sampleData = {
      articles: [
        {
          id: 1,
          title: "Welcome to Our CMS",
          content: "This is a sample news article. You can create, edit, and manage articles through this simple CMS interface. This application is now running on Netlify!",
          author: "Admin",
          createdAt: new Date().toISOString(),
          likes: 5
        },
        {
          id: 2,
          title: "Getting Started with Next.js on Netlify",
          content: "Next.js is a powerful React framework for building modern web applications. This article covers the basics of getting started with Next.js development and deploying to Netlify.",
          author: "Tech Writer",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          likes: 12
        }
      ]
    }
    await fs.writeFile(dataFile, JSON.stringify(sampleData, null, 2))
  }
}

async function readData() {
  try {
    await initializeDataFile()
    const data = await fs.readFile(dataFile, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    console.error('Error reading data:', error)
    return { articles: [] }
  }
}

async function writeData(data) {
  try {
    await fs.writeFile(dataFile, JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error writing data:', error)
    throw error
  }
}

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Content-Type': 'application/json'
  }

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' }
  }

  try {
    if (event.httpMethod === 'GET') {
      const data = await readData()
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(data.articles)
      }
    } else if (event.httpMethod === 'POST') {
      const { title, content, author } = JSON.parse(event.body)

      if (!title || !content) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'Title and content are required' })
        }
      }

      const data = await readData()
      const newArticle = {
        id: Math.max(...data.articles.map(a => a.id), 0) + 1,
        title,
        content,
        author: author || 'Anonymous',
        createdAt: new Date().toISOString(),
        likes: 0
      }

      data.articles.push(newArticle)
      await writeData(data)

      return {
        statusCode: 201,
        headers,
        body: JSON.stringify(newArticle)
      }
    }

    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    }
  } catch (error) {
    console.error('Function error:', error)
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    }
  }
}
