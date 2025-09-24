const API_BASE = 'http://localhost:3000/api';

class ApiService {
    static async request(endpoint, options = {}) {
        const url = `${API_BASE}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ error: 'Network error' }));
                throw new Error(errorData.error || `HTTP ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    static async getVisitors() {
        return this.request('/visitors');
    }

    static async createVisitor(data) {
        return this.request('/visitors', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    static async updateVisitor(id, data) {
        return this.request(`/visitors/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    static async deleteVisitor(id) {
        return this.request(`/visitors/${id}`, { method: 'DELETE' });
    }

    static async checkIn(data) {
        return this.request('/visits/check-in', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    static async generateReport(data) {
        return this.request('/reports/visits', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
}

export default ApiService;