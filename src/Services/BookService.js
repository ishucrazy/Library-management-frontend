import axios from "axios";
const API_URL = "http://localhost:8080/api/books";

const BookService={
    getAllBooks :() =>{
    return axios.get(API_URL);
     },
     addBook :(book) =>{
    return axios.post(API_URL, book);
     },
      deleteBook :(id) =>{
    return axios.delete(`${API_URL}/${id}`);
     
  }
   };

export default BookService;
