import { useState, useEffect } from 'react';
import './Todo.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/tasks';

function Todo() {
    const [tasks, setTasks] = useState([]);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const res = await fetch(API_URL);
            if (!res.ok) throw new Error('Error al conectar con la base de datos de NestJS');
            const data = await res.json();
            setTasks(data);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Asegúrate de haber creado la BD "todoapp" y tener el backend corriendo (npm run start).');
        } finally {
            setLoading(false);
        }
    };

    const createTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: newTaskTitle }),
            });
            if (res.ok) {
                setNewTaskTitle('');
                fetchTasks(); // Recargar lista
            }
        } catch (err) {
            console.error('Error al crear tarea', err);
        }
    };

    const updateStatus = async (id, currentStatus, targetStatus) => {
        if (currentStatus === targetStatus) return;

        try {
            const res = await fetch(`${API_URL}/${id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: targetStatus }),
            });
            if (res.ok) {
                setTasks(tasks.map(t =>
                    t.id === id ? { ...t, status: targetStatus } : t
                ));
            }
        } catch (err) {
            console.error('Error al actualizar tarea', err);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'status-completed';
            case 'in_progress': return 'status-progress';
            case 'cancelled': return 'status-cancelled';
            default: return '';
        }
    };

    return (
        <div className="todo-page">
            <div className="todo-container">

                <header className="todo-header">
                    <h1>Mis Tareas</h1>
                    <p>
                        Almacenadas en PostgreSQL usando NestJS Hexagonal
                    </p>
                </header>

                {error && (
                    <div className="todo-error">
                        <span>⚠</span>
                        <p>{error}</p>
                    </div>
                )}

                <form className="todo-form" onSubmit={createTask}>
                    <input
                        type="text"
                        placeholder="Añadir una nueva tarea..."
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        disabled={!!error}
                    />
                    <button type="submit" disabled={!newTaskTitle.trim() || !!error}>
                        Crear
                    </button>
                </form>

                <div className="todo-board">
                    {loading ? (
                        <div className="todo-loading">Cargando tareas...</div>
                    ) : tasks.length === 0 && !error ? (
                        <div className="todo-empty">No hay tareas creadas aún.</div>
                    ) : (
                        <div className="task-list">
                            {tasks.map(task => (
                                <div key={task.id} className={`task-card ${getStatusColor(task.status)}`}>
                                    <div className="task-content">
                                        <h3 className="task-title">{task.title}</h3>
                                        <div className="task-meta">
                                            <span className="task-date">
                                                {new Date(task.createdAt).toLocaleDateString()}
                                            </span>
                                            <span className="task-badge">
                                                {task.status.replace('_', ' ').toUpperCase()}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="task-actions">
                                        <button
                                            className={`btn-state btn-progress ${task.status === 'in_progress' ? 'active' : ''}`}
                                            onClick={() => updateStatus(task.id, task.status, 'in_progress')}
                                            title="En progreso"
                                        >
                                            ▶
                                        </button>
                                        <button
                                            className={`btn-state btn-completed ${task.status === 'completed' ? 'active' : ''}`}
                                            onClick={() => updateStatus(task.id, task.status, 'completed')}
                                            title="Completar"
                                        >
                                            ✓
                                        </button>
                                        <button
                                            className={`btn-state btn-cancelled ${task.status === 'cancelled' ? 'active' : ''}`}
                                            onClick={() => updateStatus(task.id, task.status, 'cancelled')}
                                            title="Cancelar"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Todo;
