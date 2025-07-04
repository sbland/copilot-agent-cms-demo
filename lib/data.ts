import fs from 'fs/promises'
import path from 'path'

const dataDir = path.join(process.cwd(), 'data')
const dataFile = path.join(dataDir, 'articles.json')

export interface Article {
  id: number
  title: string
  content: string
  author: string
  createdAt: string
  updatedAt?: string
  likes: number
}

export interface ArticlesData {
  articles: Article[]
}

// Initialize data file if it doesn't exist
export async function initializeDataFile(): Promise<void> {
  try {
    await fs.access(dataFile)
  } catch {
    // File doesn't exist, create it with sample data
    await fs.mkdir(dataDir, { recursive: true })
    const sampleData: ArticlesData = {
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
          title: "Getting Started with Next.js",
          content: "Next.js is a powerful React framework for building modern web applications. This article covers the basics of getting started with Next.js development.",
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
export async function readData(): Promise<ArticlesData> {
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
export async function writeData(data: ArticlesData): Promise<void> {
  try {
    await fs.writeFile(dataFile, JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error writing data:', error)
    throw error
  }
}
