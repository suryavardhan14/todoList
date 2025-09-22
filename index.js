// import express from "express";
// import cors from "cors";
// import {v4 as uuidv4} from "uuid";
// import FileSystem from "fs";
// import Path from "path";

// import { fileURLToPath } from "url";


// const app=express();
// const PORT=5000;

// app.use(cors());
// app.use(express.json());


// const __filename = fileURLToPath(import.meta.url);
// const __dirname = Path.dirname(__filename);
// const USERS_FILE = Path.join(__dirname, "users.json");


// function readFile(file) {
//   if (!FileSystem.existsSync(file)) return [];
//   const data = FileSystem.readFileSync(file, "utf-8");
//   return JSON.parse(data || "[]");
// }

// function writeFile(file, data) {
//   FileSystem.writeFileSync(file, JSON.stringify(data, null, 2));
// }

// // Register
// app.post("/auth/register", (req, res) => {
//   const { username, email, password } = req.body;
//   if (!username || !email || !password) {
//     return res.status(400).json({ error: "All fields are required" });
//   }

//   const users = readFile(USERS_FILE);
//   const userExists = users.find((u) => u.email === email);
//   if (userExists) {
//     return res.status(400).json({ error: "Email already registered" });
//   }

//   const newUser = { id: Date.now(), username, email, password };
//   users.push(newUser);
//   writeFile(USERS_FILE, users);

//   res.status(201).json({ message: "User registered successfully", user: newUser });
// });

// // Login
// // app.post("/auth/login", (req, res) => {
// //   const { email, password } = req.body;
// //   const users = readFile(USERS_FILE);
// //   const user = users.find((u) => u.email === email && u.password === password);

// //   if (!user) {
// //     return res.status(401).json({ error: "Invalid email or password" });
// //   }

// //   res.json({ message: "Login successful", user });
// // });

// app.post("/auth/login", (req, res) => {
//   const email = req.body.email?.trim().toLowerCase();
//   const password = req.body.password?.trim();

//   const users = readFile(USERS_FILE);

//   const user = users.find(
//     (u) => u.email.toLowerCase() === email && u.password === password
//   );

//   if (!user) {
//     return res.status(401).json({ error: "Invalid email or password" });
//   }

//   res.json({ message: "Login successful", user });
// });



// const filePath = Path.join(process.cwd(),"todos.json");

// const readTodos=() =>{
//     if(!FileSystem.existsSync(filePath)){
//         FileSystem.writeFileSync(filePath,JSON.stringify([]));
//     }
//     const data=FileSystem.readFileSync(filePath,"utf-8");
//     return JSON.parse(data);
// }

// const writeTodos=(todos)=> {
//     FileSystem.writeFileSync(filePath,JSON.stringify(todos,null,2));
// };

// app.get("/api/todos",(req,res) => {
//     const todos=readTodos();
//     res.json(todos);;
// })

// app.post("/api/todos",(req,res) =>{
//     const {todo} =req.body;
//     if(!todo || todo.trim() === ""){
//         return res.status(400).json({error: "Enter a todo"});
//     }

//     const todos=readTodos();
//     const newTodo ={
//         id:uuidv4(),
//         todo,
//         isCompleted:false,
//     };

//     todos.push(newTodo);
//     writeTodos(todos);
//     res.status(201).json(newTodo);

// });

// app.put("/api/todos/:id",(req,res) => {
//     const {id} =req.params;
//     const updatedTodo=req.body;

//     const todos=readTodos();
//     let index=todos.findIndex((t) => t.id===id);
//     if(index === -1){
//         return res.status(404).json({error:"Todo not found"});
//     }

//     todos[index] ={...todos[index],...updatedTodo};
//     writeTodos(todos);
//     res.json(todos[index]);
// });

// app.delete("/api/todos/:id", (req,res)=>{
//     const {id} =req.params;

//     let todos=readTodos();
//     const index=todos.findIndex((t) => t.id ===id);
//     if(index === -1){
//         return res.status(404).json({error :"Todo not found"});
//     }

//     todos.splice(index,1);
//     writeTodos(todos);
//     res.json({message:"Todo deleted successfully"});
// });

// app.listen(PORT,()=>{
//     console.log(`Server running at http://localhost:${PORT}`);
// });

// // import express from "express";
// // import cors from "cors";
// // import { v4 as uuidv4 } from "uuid";
// // import fs from "fs";
// // import path from "path";

// // const app = express();
// // const PORT = 5000;

// // app.use(cors());
// // app.use(express.json());

// // const filePath = path.join(process.cwd(), "todos.json");

// // // Read todos from JSON file
// // const readTodos = () => {
// //   if (!fs.existsSync(filePath)) {
// //     fs.writeFileSync(filePath, JSON.stringify([]));
// //   }
// //   const data = fs.readFileSync(filePath, "utf-8");
// //   return JSON.parse(data);
// // };

// // // Write todos to JSON file
// // const writeTodos = (todos) => {
// //   fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
// // };

// // // Get all todos
// // app.get("/api/todos", (req, res) => {
// //   const todos = readTodos();
// //   res.json(todos);
// // });

// // // Add a new todo
// // app.post("/api/todos", (req, res) => {
// //   const { todo } = req.body;

// //   if (!todo || todo.trim() === "") {
// //     return res.status(400).json({ error: "Todo text cannot be empty" });
// //   }

// //   const todos = readTodos();

// //   const newTodo = {
// //     id: uuidv4(),
// //     todo: todo.trim(),
// //     isCompleted: false,
// //     createdAt: new Date().toISOString(),
// //     updatedAt: new Date().toISOString()
// //   };

// //   todos.push(newTodo);
// //   writeTodos(todos);

// //   res.status(201).json(newTodo);
// // });

// // // Update a todo (edit text or toggle completed)
// // app.put("/api/todos/:id", (req, res) => {
// //   const { id } = req.params;
// //   const updatedData = req.body;

// //   const todos = readTodos();
// //   const index = todos.findIndex(t => t.id === id);

// //   if (index === -1) {
// //     return res.status(404).json({ error: "Todo not found" });
// //   }

// //   const updatedTodo = {
// //     ...todos[index],
// //     ...updatedData,
// //     updatedAt: new Date().toISOString() // update timestamp
// //   };

// //   todos[index] = updatedTodo;
// //   writeTodos(todos);

// //   res.json(updatedTodo);
// // });

// // // Delete a todo
// // app.delete("/api/todos/:id", (req, res) => {
// //   const { id } = req.params;
// //   let todos = readTodos();
// //   const index = todos.findIndex(t => t.id === id);

// //   if (index === -1) {
// //     return res.status(404).json({ error: "Todo not found" });
// //   }

// //   todos.splice(index, 1);
// //   writeTodos(todos);

// //   res.json({ message: "Todo deleted successfully" });
// // });

// // // Start server
// // app.listen(PORT, () => {
// //   console.log(`Server running at http://localhost:${PORT}`);
// // });


import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const USERS_FILE = path.join(__dirname, "users.json");
const TODOS_FILE = path.join(__dirname, "todos.json");

// Helper functions
function readFile(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data || "[]");
}

function writeFile(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// --- AUTH ROUTES ---

// Register
app.post("/auth/register", (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const users = readFile(USERS_FILE);
  const normalizedEmail = email.trim().toLowerCase();

  const userExists = users.find((u) => u.email.toLowerCase() === normalizedEmail);
  if (userExists) {
    return res.status(400).json({ error: "Email already registered" });
  }

  const newUser = {
    id: Date.now(),
    username: username.trim(),
    email: normalizedEmail,
    password: password.trim()
  };

  users.push(newUser);
  writeFile(USERS_FILE, users);

  res.status(201).json({ message: "User registered successfully", user: newUser });
});

// Login
app.post("/auth/login", (req, res) => {
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password?.trim();

  const users = readFile(USERS_FILE);
  const user = users.find((u) => u.email.toLowerCase() === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  res.json({ message: "Login successful", user });
});

// --- TODO ROUTES ---

// Read todos
const readTodos = () => {
  if (!fs.existsSync(TODOS_FILE)) {
    fs.writeFileSync(TODOS_FILE, JSON.stringify([]));
  }
  const data = fs.readFileSync(TODOS_FILE, "utf-8");
  return JSON.parse(data || "[]");
};

const writeTodos = (todos) => {
  fs.writeFileSync(TODOS_FILE, JSON.stringify(todos, null, 2));
};

// Get all todos
app.get("/api/todos", (req, res) => {
  const todos = readTodos();
  res.json(todos);
});

// Add a new todo
app.post("/api/todos", (req, res) => {
  const { todo } = req.body;
  if (!todo || todo.trim() === "") {
    return res.status(400).json({ error: "Enter a todo" });
  }

  const todos = readTodos();
  const newTodo = {
    id: uuidv4(),
    todo: todo.trim(),
    isCompleted: false
  };

  todos.push(newTodo);
  writeTodos(todos);

  res.status(201).json(newTodo);
});

// Update a todo
app.put("/api/todos/:id", (req, res) => {
  const { id } = req.params;
  const updatedTodo = req.body;

  const todos = readTodos();
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: "Todo not found" });

  todos[index] = { ...todos[index], ...updatedTodo };
  writeTodos(todos);

  res.json(todos[index]);
});

// Delete a todo
app.delete("/api/todos/:id", (req, res) => {
  const { id } = req.params;

  const todos = readTodos();
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: "Todo not found" });

  todos.splice(index, 1);
  writeTodos(todos);

  res.json({ message: "Todo deleted successfully" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
