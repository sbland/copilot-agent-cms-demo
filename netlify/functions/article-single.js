const fs = require('fs').promises
const path = require('path')

const dataDir = path.join('/tmp', 'cms-data')
const dataFile = path.join(dataDir, 'articles.json')

async function readData() {
  try {
    const data = await fs.readFile(dataFile, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    return { articles: [] }
  }
}

async function writeData(data) {
  try {
    await fs.mkdir(dataDir, { recursive: true })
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

  const id = parseInt(event.queryStringParameters?.id)

  try {
    const data = await readData()

    if (event.httpMethod === 'GET') {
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
    } else if (event.httpMethod === 'PUT') {
      const { title, content, author } = JSON.parse(event.body)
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
    } else if (event.httpMethod === 'DELETE') {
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
