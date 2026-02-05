import axios from 'axios'

export const http = axios.create({
  baseURL: 'https://customercrud-1qh5.onrender.com',
})

http.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err?.response?.data?.message ||
      err?.response?.data ||
      err?.message ||
      'Request failed'
    const wrapped = new Error(message)
    if (err?.response?.status) wrapped.status = err.response.status
    return Promise.reject(wrapped)
  },
)

