// API service for communicating with the Flask backend
const API_BASE_URL = 'http://localhost:5000/api'

class ApiService {
  constructor() {
    this.token = localStorage.getItem('authToken')
  }

  // Helper method to make HTTP requests
  async makeRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    }

    // Add authorization header if token exists
    if (this.token) {
      config.headers.Authorization = `Bearer ${this.token}`
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Request failed')
      }

      return data
    } catch (error) {
      console.error('API Request failed:', error)
      throw error
    }
  }

  // Authentication methods
  async login(username, password) {
    const response = await this.makeRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    })

    if (response.access_token) {
      this.token = response.access_token
      localStorage.setItem('authToken', this.token)
    }

    return response
  }

  async register(userData) {
    return await this.makeRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    })
  }

  logout() {
    this.token = null
    localStorage.removeItem('authToken')
  }

  // User management methods
  async getUsers() {
    return await this.makeRequest('/users')
  }

  async createUser(userData) {
    return await this.makeRequest('/users', {
      method: 'POST',
      body: JSON.stringify(userData)
    })
  }

  async updateUser(userId, userData) {
    return await this.makeRequest(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData)
    })
  }

  async deleteUser(userId) {
    return await this.makeRequest(`/users/${userId}`, {
      method: 'DELETE'
    })
  }

  // Tank management methods
  async getTanks() {
    return await this.makeRequest('/tanks')
  }

  async createTank(tankData) {
    return await this.makeRequest('/tanks', {
      method: 'POST',
      body: JSON.stringify(tankData)
    })
  }

  async updateTank(tankId, tankData) {
    return await this.makeRequest(`/tanks/${tankId}`, {
      method: 'PUT',
      body: JSON.stringify(tankData)
    })
  }

  async deleteTank(tankId) {
    return await this.makeRequest(`/tanks/${tankId}`, {
      method: 'DELETE'
    })
  }

  // Station management methods
  async getStations() {
    return await this.makeRequest('/stations')
  }

  async createStation(stationData) {
    return await this.makeRequest('/stations', {
      method: 'POST',
      body: JSON.stringify(stationData)
    })
  }

  async updateStation(stationId, stationData) {
    return await this.makeRequest(`/stations/${stationId}`, {
      method: 'PUT',
      body: JSON.stringify(stationData)
    })
  }

  async deleteStation(stationId) {
    return await this.makeRequest(`/stations/${stationId}`, {
      method: 'DELETE'
    })
  }

  // Route management methods
  async getRoutes() {
    return await this.makeRequest('/routes')
  }

  async createRoute(routeData) {
    return await this.makeRequest('/routes', {
      method: 'POST',
      body: JSON.stringify(routeData)
    })
  }

  async updateRoute(routeId, routeData) {
    return await this.makeRequest(`/routes/${routeId}`, {
      method: 'PUT',
      body: JSON.stringify(routeData)
    })
  }

  async deleteRoute(routeId) {
    return await this.makeRequest(`/routes/${routeId}`, {
      method: 'DELETE'
    })
  }

  async startRoute(routeId) {
    return await this.makeRequest(`/routes/${routeId}/start`, {
      method: 'POST'
    })
  }

  async completeRoute(routeId) {
    return await this.makeRequest(`/routes/${routeId}/complete`, {
      method: 'POST'
    })
  }

  // Dashboard and reports methods
  async getDashboardStats() {
    return await this.makeRequest('/dashboard/stats')
  }

  async getReports(dateRange = {}) {
    const params = new URLSearchParams(dateRange)
    return await this.makeRequest(`/reports?${params}`)
  }

  // Helper method to check if user is authenticated
  isAuthenticated() {
    return !!this.token
  }
}

// Create and export a singleton instance
const apiService = new ApiService()
export default apiService

