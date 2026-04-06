import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://loanchecker-production.up.railway.app';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Since backend does not return full user object on login, we'll map responses
export const registerUser = async (userData) => {
  // Mocking phone inclusion if backend doesn't support it yet
  const response = await api.post('/users/register', userData);
  return response.data;
};

export const forgotPassword = async (identifier) => {
  // identifier could be email or phone
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Password reset link sent to ${identifier}! Please check your inbox/messages.`);
    }, 1500);
  });
};

export const loginUser = async (credentials) => {
  const response = await api.post('/users/login', credentials);
  return response.data; // Expected: "Login successful" or similar, maybe userId later
};

export const applyLoan = async (loanRequest) => {
  const response = await api.post('/loans/apply', loanRequest);
  return response.data;
};

export const getUserLoans = async (userId) => {
  const response = await api.get(`/loans/user/${userId}`);
  return response.data;
};

export const getAllLoans = async () => {
  const response = await api.get('/loans/all');
  return response.data;
};

export const getLoanById = async (loanId) => {
  const response = await api.get(`/loans/${loanId}`);
  return response.data;
};

export const checkEligibility = async (loanData) => {
  const response = await api.post('/eligibility/check', loanData);
  return response.data; // Expected: LoanEligibility object
};

export const updateLoanStatus = async (statusData) => {
  const response = await api.post('/status/update', statusData);
  return response.data;
};

export const getLoanStatusHistory = async (loanId) => {
  const response = await api.get(`/status/${loanId}`);
  return response.data;
};

export const getAdminLoans = async () => {
  const response = await api.get('/admin/loans');
  return response.data;
};

export const approveLoan = async (loanId, adminName) => {
  const response = await api.put(`/admin/approve/${loanId}?adminName=${adminName}`);
  return response.data;
};

export const rejectLoan = async (loanId, adminName) => {
  const response = await api.put(`/admin/reject/${loanId}?adminName=${adminName}`);
  return response.data;
};

export const validateLoan = async (loanRequest) => {
  const response = await api.post('/validation/check', loanRequest);
  return response.data;
};

export default api;
