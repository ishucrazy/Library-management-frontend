import axios from 'axios';
 
const API = 'http://localhost:8080';

export const authService = {
  login: (data) => axios.post(`${API}/api/sign/login`, data),
  signUp: (data) => axios.post(`${API}/api/sign/register`, data)
};


export const bookService = {
    getAllBooks:() => axios.get(`${API}/api/books`),
    getBookById:(id) => axios.get(`${API}/api/books/${id}`),
    addBook:(book) => axios.post(`${API}/api/books`, book),
    deleteBook:(id) => axios.delete(`${API}/api/books/${id}`)
};

export const userService = {
    getAllUsers:() => axios.get(`${API}/api/users`),
    getUserById:(id) => axios.get(`${API}/api/users/${id}`),
    addUser:(user) => axios.post(`${API}/api/users`, user),
    deleteUser:(id) => axios.delete(`${API}/api/users/${id}`)
};