const fs = require('fs').promises
const path = require('path')

const dataDir = path.join('/tmp', 'cms-data')
const dataFile = path.join(dataDir, 'articles.json')

async function readData() {
  try {
    const data = await fs.readFile(dataFile, 'utf-8')
    return JSON.parse(data)
  } catch {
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
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  }

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' }
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    }
  }

  const id = parseInt(event.queryStringParameters?.id)

  try {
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
  } catch (error) {
    console.error('Function error:', error)
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    }
  }
}
