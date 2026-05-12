import React, { useEffect, useState } from 'react';

function TaskForm({ onSubmit, initialData = {}, buttonText }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    setTitle(initialData.title || '');
    setDescription(initialData.description || '');
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('O título da tarefa é obrigatório.');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
    });

    if (!initialData.id) {
      setTitle('');
      setDescription('');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label>Título</label>
      <input
        type="text"
        placeholder="Digite o título da tarefa"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Descrição</label>
      <textarea
        placeholder="Digite a descrição da tarefa"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">{buttonText}</button>
    </form>
  );
}

export default TaskForm;