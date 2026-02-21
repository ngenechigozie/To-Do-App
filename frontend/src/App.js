import React, {useState, useEffect} from 'react';
import axios from 'axios';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState([])

  //Load todos from the backend
  useEffect(() => {
    axios.get('http://localhost:5000/api/todos')
    .then(res => setTodos(res.data))
    .catch(err => console.log(err));
  }, []);

  //Add new todo
  const addTodo = (text) =>{
    axios.post('http://localhost:5000/api/todos', {text})
    .then(res => setTodos ([...todos, res.data]))
    .catch(err => console.log (err));
  };

  //Update completion status
  const toggleCompleted  = (id, completed) => {
    axios.put (`http://localhost:5000/api/todos/${id}`, {completed})
    .then(() => {
      setTodos(todos.map(todo =>
        todo.id ===id ? { ...todo, completed} : todo
      ));
    })
    .catch(err => console.log(err));
  };


  //Delete todo
  const deleteTodo = (id) => {
    axios.delete(`http://localhost:5000/api/todos/${id}`)
    .then(() => {
      setTodos(todos.filter(todo => todo.id !==id));
    })
    .catch(err => console.log(err))
  };

  return (
    <div className="app">
      <h1>Welcome, this is Chigozie's To-Do App</h1>
      <AddTodo addTodo = {addTodo} />
      <TodoList
        todos = {todos}
        toggleCompleted = {toggleCompleted}
        deleteTodo = {deleteTodo}
      />
    </div>
  );
}

export default App;
