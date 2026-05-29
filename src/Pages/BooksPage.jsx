import React,{ useEffect, useState } from 'react';
import BookService from '../Services/BookService';
import {useNavigate} from 'react-router-dom'

function BooksPage({setIsLoggedIn}) {
    const [books, setBooks] = useState([]);
    const[showForm,setShowForm] = useState(false);
    const [loading, setLoading]= useState(false);
    const [title, setTitle] = useState('');
    const [author, setAuthor]=useState('');
    const[quantity, setQuantity] =useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async() =>{
        setLoading(true);
        try{
            const res = await BookService.getAllBooks();
            console.log('Books from Backend:', res.data);
            setBooks(res.data);
        }
        catch(err){
            console.log(' Get Error', err);
        }
        finally{
            setLoading(false);
        }
    }
        
    const addBooks = async (e) => {
        e.preventDefault();
        
        const newBook = {
            title: title,
            author: author,
            quantity: parseInt(quantity)
        }

        await BookService.addBook(newBook);
        setTitle('');
        setAuthor('');
        setQuantity('');
        setShowForm(false);
        fetchBooks();
    }
        

        const deleteBook = async (bookId) => {
            console.log('Deleting Id:', bookId);
            if (!bookId) {
                alert('ID missing');
                return;
            }

            try {
                await BookService.deleteBook(bookId);
                fetchBooks();
            } catch (err) {
                console.log('DELETE Error:', err);
            }
        };

        const handelLogout = () =>{
            localStorage.removeItem('isLoggedIn');
            navigate('/login');
        }

    return (
        <div className="books-page">
            <div className="page-header">
                <div>
                    <p className="page-subtitle">Your library catalog at a glance</p>
                    <h1>Books List</h1>
                </div>
                <div className="page-actions">
                    <button className="primary-btn" onClick={() => setShowForm(!showForm)}>
                        {showForm ? 'Cancel' : 'Add Book'}
                    </button>
                    <button className="secondary-btn" onClick={handelLogout}>
                        Logout
                    </button>
                </div>
            </div>

            {showForm && (
                <form className="book-form" onSubmit={addBooks}>
                    <input
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <input
                        placeholder="Author"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Quantity"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                    />

                    <button className="primary-btn" type="submit">Save Book</button>
                </form>
            )}

            {loading ? (
                <p className="loading-text">Loading...</p>
            ) : (
                <div className="table-wrapper">
                    <table className="books-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Quantity</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.length === 0 ? (
                                <tr>
                                    <td colSpan={5}>No books found</td>
                                </tr>
                            ) : (
                                books.map((book) => (
                                    <tr key={book.bookId}>
                                        <td>{book.bookId}</td>
                                        <td>{book.title}</td>
                                        <td>{book.author}</td>
                                        <td>{book.quantity}</td>
                                        <td>
                                            <button className="danger-btn" onClick={() => deleteBook(book.bookId)}>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default BooksPage;
