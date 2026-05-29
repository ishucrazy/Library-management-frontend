import { BrowserRouter,Routes,Route,Navigate } from 'react-router-dom'
import React, { useEffect, useState } from 'react'
import BooksPage from './Pages/BooksPage'
import LoginPage from './Pages/LoginPage'
import SignUpPage from './Pages/SignUpPage'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import './App.css'
import MembersPage from './Pages/MembersPage'
import Layout from './components/Layout'




function App(){
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loggedInValue = localStorage.getItem('isLoggedIn');
    setIsLoggedIn(loggedInValue === 'true');
    setLoading(false);
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={isLoggedIn ? '/books' : '/login'} replace />} />
        <Route
          path="/login"
          element={
            isLoggedIn ? <Navigate to="/dashboard" replace /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />
          }
        />
        <Route
          path="/books"
          element={isLoggedIn ? <BooksPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Layout setIsLoggedIn={setIsLoggedIn}><Dashboard/></Layout> : <Navigate to="/login" replace />}
        />
        <Route
          path="/members"
          element={isLoggedIn ? <MembersPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/signup"
          element={isLoggedIn ? <Navigate to="/books" replace /> : <SignUpPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
        
        
        
        
        
    
    
  

  

