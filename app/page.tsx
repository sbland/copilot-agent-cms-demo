'use client'

import { useState, useEffect } from 'react'

interface Article {
  id: number
  title: string
  content: string
  author: string
  createdAt: string
  updatedAt?: string
  likes: number
}

interface FormData {
  title: string
  content: string
  author: string
}

export default function HomePage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingArticle, setEditingArticle] = useState<Article | null>(null)
  const [formData, setFormData] = useState<FormData>({
    title: '',
    content: '',
    author: ''
  })

  // Fetch articles from API
  useEffect(() => {
    fetchArticles()
  }, [])

  const fetchArticles = async () => {
    try {
      const response = await fetch('/.netlify/functions/api/articles')
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      
      // Ensure data is an array
      if (Array.isArray(data)) {
        setArticles(data)
      } else {
        console.error('Expected array but got:', data)
        setArticles([])
      }
    } catch (error) {
      console.error('Error fetching articles:', error)
      // Set empty array as fallback
      setArticles([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingArticle
        ? `/.netlify/functions/api/articles/${editingArticle.id}`
        : '/.netlify/functions/api/articles'

      const method = editingArticle ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        await fetchArticles()
        setFormData({ title: '', content: '', author: '' })
        setShowCreateForm(false)
        setEditingArticle(null)
      } else {
        const errorData = await response.json()
        console.error('Error saving article:', errorData)
        alert(`Error: ${errorData.error || 'Failed to save article'}`)
      }
    } catch (error) {
      console.error('Error saving article:', error)
      alert('Failed to save article. Please try again.')
    }
  }

  const handleLike = async (id: number) => {
    try {
      const response = await fetch(`/.netlify/functions/api/articles/${id}/like`, {
        method: 'POST',
      })
      if (response.ok) {
        await fetchArticles()
      } else {
        const errorData = await response.json()
        console.error('Error liking article:', errorData)
        alert(`Error: ${errorData.error || 'Failed to like article'}`)
      }
    } catch (error) {
      console.error('Error liking article:', error)
      alert('Failed to like article. Please try again.')
    }
  }

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        const response = await fetch(`/.netlify/functions/api/articles/${id}`, {
          method: 'DELETE',
        })
        if (response.ok) {
          await fetchArticles()
        } else {
          const errorData = await response.json()
          console.error('Error deleting article:', errorData)
          alert(`Error: ${errorData.error || 'Failed to delete article'}`)
        }
      } catch (error) {
        console.error('Error deleting article:', error)
        alert('Failed to delete article. Please try again.')
      }
    }
  }

  const startEdit = (article: Article) => {
    setEditingArticle(article)
    setFormData({
      title: article.title,
      content: article.content,
      author: article.author
    })
    setShowCreateForm(true)
  }

  const cancelEdit = () => {
    setEditingArticle(null)
    setFormData({ title: '', content: '', author: '' })
    setShowCreateForm(false)
  }

  if (loading) {
    return <div className="loading">Loading articles...</div>
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📰 News CMS</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowCreateForm(!showCreateForm)}
        >
          {showCreateForm ? 'Cancel' : 'Create Article'}
        </button>
      </header>

      {showCreateForm && (
        <div className="form-container">
          <h2>{editingArticle ? 'Edit Article' : 'Create New Article'}</h2>
          <form onSubmit={handleSubmit} className="article-form">
            <input
              type="text"
              placeholder="Article Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Author Name"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
            />
            <textarea
              placeholder="Article Content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={6}
              required
            />
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingArticle ? 'Update' : 'Create'} Article
              </button>
              {editingArticle && (
                <button type="button" className="btn btn-secondary" onClick={cancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      <div className="articles-container">
        <h2>Articles ({articles.length})</h2>
        {articles.length === 0 ? (
          <p className="no-articles">No articles found. Create your first article!</p>
        ) : (
          <div className="articles-grid">
            {articles.map((article) => (
              <article key={article.id} className="article-card">
                <h3>{article.title}</h3>
                <p className="article-meta">
                  By {article.author} • {new Date(article.createdAt).toLocaleDateString()}
                  {article.updatedAt && (
                    <span> • Updated {new Date(article.updatedAt).toLocaleDateString()}</span>
                  )}
                </p>
                <p className="article-content">{article.content}</p>
                <div className="article-actions">
                  <button
                    className="btn btn-like"
                    onClick={() => handleLike(article.id)}
                  >
                    👍 {article.likes}
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => startEdit(article)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(article.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
