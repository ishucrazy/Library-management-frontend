import axios from "axios";
const API = "http://localhost:8080";

export const userService = {
    getAllUsers: async() => {
      const  response = await axios.get(`${API}/api/users`);
      return response.data;
    },


    addUser: (userData) => {
        return axios.post(`${API}/api/users`, userData);
    },


    deleteUser: (id) => {
        return axios.delete(`${API}/api/users/${id}`);
    }
};