const express = require('express');
const cors = require ('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 5000;

// To connect to SQLite database
const db = new sqlite3.Database('./todos.db');

app.use(cors());
app.use(express.json());

//Create table
db.run(`
    CREATE TABLE IF NOT EXISTS todos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    completed INTEGER DEFAULT 0
    )
   `);


// To GET all todos
app.get('/api/todos', (req,res) => {
    db.all('SELECT * FROM todos', [], (err,rows) => {
        res.json(rows);
    });
});

//To POST a new todo
app.post('/api/todos', (req,res) => {
    const {text} = req.body;

    if (!text) {
        return res.status(400).json({error: 'Please enter a task'});
    }

    db.run('INSERT INTO todos (text, completed) VALUES(?,?)', 
        [text,0], function(){
        res.json({ id: this.lastID, text, completed:0 });
    });
});


//UPDATE a todo
app.put('/api/todos/:id', (req,res) =>{
    const {completed} = req.body;
    const {id} =req.params;

    db.run(
        'UPDATE todos SET completed = ? WHERE id = ?',
        [completed ? 1: 0, id],
        function () {
            res.json({id,completed});
        }
    );
});


//DELETE a todo
app.delete('/api/todos/:id', (req,res) => {
    const {id} = req.params;

    db.run('DELETE FROM todos WHERE id = ?', [id], function() {
        res.status(204).send();
    });
});


//To start the server
app.listen(PORT, () =>{
    console.log (`Server is running on http://localhost:${PORT}`);
})