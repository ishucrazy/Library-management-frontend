import React, {useState,useEffect} from 'react'
import BooksPage from '../Pages/BooksPage';
import MembersPage from '../Pages/MembersPage';
import BookService from '../Services/BookService';




function Dashboard({ activePage }) {
    const [totalBooks, setTotalBooks] = useState(0);
    const [totalMembers, setTotalMembers] = useState(0);
    const [issuedBookCount, setIssuedBookCount] = useState(0);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
         fetchDashboardData()}, []);

    const fetchDashboardData = async () => {
        try {
            const res = await BookService.getAllBooks()
            const books = res.data;
            console.log('Books from API:' , books);
            setTotalBooks(books.length);
             setLoading(false);

    
           
        } catch (error) {
            console.log('API Error',error);
            setLoading(false);
        }
    };



    const renderPage = () => {
        switch (activePage) {
            case 'dashboard':
                
            case 'books':
                return <BooksPage />;
            case 'members':
                return <MembersPage />;
        }
         return <div>{renderPage()}</div>
    }
            
return (
        <div className="dashboard">
            <div className="dashboard-header">
                <div>
                    <p className="dashboard-subtitle">Welcome back to your library control center</p>
                    <h1>Library Dashboard</h1>
                </div>
            </div>
            <div className="stats-grid">
                <div className="stat-card">
                    <span className="stat-label">Total Books</span>
                    <span className="stat-value">{totalBooks}</span>
                </div>
                <div className="stat-card accent">
                    <span className="stat-label">Total Members</span>
                    <span className="stat-value">{totalMembers}</span>
                </div>
                <div className="stat-card accent-alt">
                    <span className="stat-label">Books Issued</span>
                    <span className="stat-value">{issuedBookCount}</span>
                </div>
            </div>
        </div>
    )
}

    

export default Dashboard