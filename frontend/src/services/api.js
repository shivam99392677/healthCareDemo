const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const jsonRequest = async (url, options = {}) => {
  const response = await fetch(`${BASE_URL}${url}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export const verifyUIID = (uiid) =>
  jsonRequest('/verify-uiid', {
    method: 'POST',
    body: JSON.stringify({ uiid })
  });

export const getInsurance = (uiid) => jsonRequest(`/insurance/${uiid}`);

export const sendOtp = (mobile) =>
  jsonRequest('/send-otp', {
    method: 'POST',
    body: JSON.stringify({ mobile })
  });

export const verifyOtp = (mobile, otp) =>
  jsonRequest('/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ mobile, otp })
  });

export const preauth = (payload, token) =>
  jsonRequest('/preauth', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload)
  });
