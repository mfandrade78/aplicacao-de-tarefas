import React, { useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import { TaskContext } from '../context/TaskContext';

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, editTask } = useContext(TaskContext);

  const task = getTaskById(id);

  const handleEditTask = (updatedData) => {
    editTask(id, updatedData);
    navigate('/');
  };

  if (!task) {
    return (
      <div className="container">
        <h2>Tarefa não encontrada</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Editar Tarefa</h2>
      <TaskForm
        initialData={task}
        onSubmit={handleEditTask}
        buttonText="Atualizar Tarefa"
      />
    </div>
  );
}

export default EditTask;