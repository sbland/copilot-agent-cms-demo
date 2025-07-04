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
    // File doesn't exist, create it with sample data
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
          createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
          likes: 12
        }
      ]
    }
    await fs.writeFile(dataFile, JSON.stringify(sampleData, null, 2))
  }
}

// Helper function to read data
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

// Helper function to write data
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

  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    }
  }

  // Debug logging
  console.log('Function called with:', {
    httpMethod: event.httpMethod,
    path: event.path,
    rawUrl: event.rawUrl
  })

  const { path: requestPath, httpMethod } = event

  // Handle both /api/ and direct function calls
  let pathSegments = requestPath.replace('/api/', '').replace('/.netlify/functions/api/', '').split('/').filter(Boolean)

  // If no path segments, check query parameters for compatibility
  if (pathSegments.length === 0 && event.queryStringParameters && event.queryStringParameters.path) {
    pathSegments = event.queryStringParameters.path.split('/').filter(Boolean)
  }

  console.log('Processing path segments:', pathSegments)

  try {
    // Route: /api/articles
    if (pathSegments.length === 1 && pathSegments[0] === 'articles') {
      if (httpMethod === 'GET') {
        // GET /api/articles - Fetch all articles
        const data = await readData()
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(data.articles)
        }
      } else if (httpMethod === 'POST') {
        // POST /api/articles - Create new article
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
    }
    // Route: /api/articles/[id]
    else if (pathSegments.length === 2 && pathSegments[0] === 'articles') {
      const id = parseInt(pathSegments[1])

      if (httpMethod === 'GET') {
        // GET /api/articles/[id] - Fetch single article
        const data = await readData()
        const article = data.articles.find(a => a.id === id)

        if (!article) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Article not found' })
          }
        }

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(article)
        }
      } else if (httpMethod === 'PUT') {
        // PUT /api/articles/[id] - Update article
        const { title, content, author } = JSON.parse(event.body)
        const data = await readData()
        const articleIndex = data.articles.findIndex(a => a.id === id)

        if (articleIndex === -1) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Article not found' })
          }
        }

        data.articles[articleIndex] = {
          ...data.articles[articleIndex],
          title: title || data.articles[articleIndex].title,
          content: content || data.articles[articleIndex].content,
          author: author || data.articles[articleIndex].author,
          updatedAt: new Date().toISOString()
        }

        await writeData(data)
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(data.articles[articleIndex])
        }
      } else if (httpMethod === 'DELETE') {
        // DELETE /api/articles/[id] - Delete article
        const data = await readData()
        const articleIndex = data.articles.findIndex(a => a.id === id)

        if (articleIndex === -1) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Article not found' })
          }
        }

        data.articles.splice(articleIndex, 1)
        await writeData(data)
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ message: 'Article deleted successfully' })
        }
      }
    }
    // Route: /api/articles/[id]/like
    else if (pathSegments.length === 3 && pathSegments[0] === 'articles' && pathSegments[2] === 'like') {
      const id = parseInt(pathSegments[1])

      if (httpMethod === 'POST') {
        // POST /api/articles/[id]/like - Like an article
        const data = await readData()
        const articleIndex = data.articles.findIndex(a => a.id === id)

        if (articleIndex === -1) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Article not found' })
          }
        }

        data.articles[articleIndex].likes += 1
        await writeData(data)

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ likes: data.articles[articleIndex].likes })
        }
      }
    }

    // Route not found
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: 'Route not found' })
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
