import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to all requests if it exists
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  register: (data: any) => API.post('/auth/register', data),
  login: (data: any) => API.post('/auth/login', data),
  forgotPassword: (data: any) => API.post('/auth/forgot-password', data),
  resetPassword: (data: any) => API.post('/auth/reset-password', data),
};

// Users & Stats endpoints
export const userAPI = {
  getProfile: () => API.get('/users/me'),
  getStats: () => API.get('/users/stats'),
  getBadges: () => API.get('/users/me/badges'),
  downloadReport: () => API.get('/users/me/report', { responseType: 'blob' }),
};

// Coding Questions endpoints
export const questionsAPI = {
  getAll: () => API.get('/questions'),
  getById: (id: number | string) => API.get(`/questions/${id}`),
  create: (data: any) => API.post('/questions', data),
  update: (id: number | string, data: any) => API.put(`/questions/${id}`, data),
  delete: (id: number | string) => API.delete(`/questions/${id}`),
};

// Coding Submissions endpoints
export const submissionAPI = {
  submit: (data: { questionId: number; code: string; language: string }) => API.post('/submission', data),
  getByUser: (userId: number | string) => API.get(`/submission/user/${userId}`),
};

// MCQ Tests endpoints
export const testAPI = {
  getAll: () => API.get('/tests'),
  getById: (id: number | string) => API.get(`/tests/${id}`),
  getQuestions: (id: number | string) => API.get(`/tests/${id}/questions`),
  submit: (id: number | string, data: { answers: Array<{ questionId: number; selectedOption: string }> }) =>
    API.post(`/tests/${id}/submit`, data),
  getResults: () => API.get('/tests/user/results'),
  createTest: (data: any) => API.post('/tests', data),
  addQuestion: (testId: number | string, data: any) => API.post(`/tests/${testId}/questions`, data),
};

// Leaderboard endpoints
export const leaderboardAPI = {
  getRankings: () => API.get('/leaderboard'),
};

export const adminAPI = {
  getAnalytics: () => API.get('/admin/analytics'),
};

export const contestAPI = {
  getAllContests: () => API.get('/contests'),
  getContest: (id: number) => API.get(`/contests/${id}`),
  joinContest: (id: number) => API.post(`/contests/${id}/join`),
  getLeaderboard: (id: number) => API.get(`/contests/${id}/leaderboard`),
  createContest: (data: any) => API.post('/contests', data)
};

export const aiAPI = {
  generateQuestion: (data: any) => API.post('/ai/generate-question', data),
  analyzeInterview: (data: any) => API.post('/ai/interview/analyze', data)
};

export default API;
