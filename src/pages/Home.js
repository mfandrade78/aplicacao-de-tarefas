import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

function Home() {
  const { tasks, removeTask, toggleTaskStatus } = useContext(TaskContext);

  return (
    <div className="container">
      <h2>Lista de Tarefas</h2>

      {tasks.length === 0 ? (
        <p>Nenhuma tarefa cadastrada.</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <div key={task.id} className="task-card">
              <h3 className={task.completed ? 'done' : ''}>{task.title}</h3>
              <p>{task.description || 'Sem descrição.'}</p>
              <span className={task.completed ? 'status done-status' : 'status pending-status'}>
                {task.completed ? 'Concluída' : 'Pendente'}
              </span>

              <div className="task-actions">
                <button onClick={() => toggleTaskStatus(task.id)}>
                  {task.completed ? 'Reabrir' : 'Concluir'}
                </button>

                <Link to={`/edit-task/${task.id}`} className="edit-btn">
                  Editar
                </Link>

                <button className="delete-btn" onClick={() => removeTask(task.id)}>
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;