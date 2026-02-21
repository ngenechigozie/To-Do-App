import React, {useState} from 'react';

function AddTodo ({addTodo}) {
    const [text, setText] = useState ('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) {
            alert("Please enter a task.");
            return;
        }
        addTodo(text);
        setText('');
    };

    return (
        <form className="add-todo" onSubmit = {handleSubmit}>
            <input
                type="text"
                placeholder = "Add a new task.."
                value = {text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit">Add</button>
        </form>    
    );
}

export default AddTodo;