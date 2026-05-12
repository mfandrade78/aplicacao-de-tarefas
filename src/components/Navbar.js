import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <h1>To-Do List</h1>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/add-task">Adicionar Tarefa</Link>
            </div>
        </nav>
    );
}

export default Navbar;