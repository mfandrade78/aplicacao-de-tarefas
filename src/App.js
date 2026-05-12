import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddTask from './pages/AddTask';
import EditTask  from './pages/EditTask';

function App() {
    return (
        <TaskProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/add-task" element={<AddTask/>}>
                    <Route path="/edit-task/:id" element={<EditTask/>}>
                </Routes>
            </BrowserRouter>
        </TaskProvider>
    );
}

export default App;