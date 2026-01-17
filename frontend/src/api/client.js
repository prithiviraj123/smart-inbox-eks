import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
})

export const analyzeMessage = async (message) => {
  const response = await api.post('/api/analyze', message)
  return response.data
}

export const getMessages = async () => {
  const response = await api.get('/api/messages')
  return response.data
}

export const getStats = async () => {
  const response = await api.get('/api/stats')
  return response.data
}
