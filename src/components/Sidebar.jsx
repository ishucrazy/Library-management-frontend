import React from 'react';
import { FaHome, FaBook, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Sidebar({ setIsLoggedIn }) {
    const navigate =useNavigate();

    const handleLogout = () =>{
        localStorage.removeItem('isLoggedIn');
        if(setIsLoggedIn) setIsLoggedIn(false);
        navigate('/login')
    }

    const menuItems = [
        {id : 'dashboard' , label:'Dashboard'},
        { id: 'books', label: 'Books' },
        {id:'members', label:'Members'}
    ];



    return (
        <div className='sidebar'>
            <h2>Library</h2>
        
            <div onClick={()=>navigate('/dashboard')}> Dashboard</div>
            <div onClick={()=>navigate('/books')}> Book List</div>
            <div onClick={()=>navigate('/members')}> Members</div>
            
            
            <div className="logout-btn" onClick={handleLogout}>Logout</div>
        
        </div>
    );
}

export default Sidebar;
