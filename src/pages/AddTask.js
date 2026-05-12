import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import { TaskContext } from '../context/TaskContext';

function AddTask() {
    const { addTask } = useContext(TaskContext);
    const navigate = useNavigate();

    const handleAddTask = (taskData) => {
        addTask(taskData.title, taskData.description);
        navigate('/');
    };

    return (
        <div className="container">
            <h2>Adicionar tarefa</h2>
            <TaskForm submit={handleAddTask} buttonText="Salvar Tarefa" />
        </div>
    );
}

export default AddTask;