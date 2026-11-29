// Axios instance dùng chung. Gọi API bằng đường dẫn tương đối, ví dụ api.get('/products').
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

export default api;
