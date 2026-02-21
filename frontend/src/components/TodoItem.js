import React from 'react';

function TodoItem({todo, toggleCompleted, deleteTodo}){
    return (
        <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <span onClick={() => toggleCompleted(todo.id, !todo.completed)}>
                {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </li>

    );
}

export default TodoItem;