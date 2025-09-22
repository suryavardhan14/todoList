// import { useState,useEffect } from 'react'
// import Navbar from './components/Navbar'
// import './app.css';
// import { unstable_batchedUpdates } from 'react-dom';
// import { FaEdit } from "react-icons/fa";
// import { v4 as uuidv4} from 'uuid' 
// import { MdDelete } from "react-icons/md";
// import axios from 'axios';

// function App() { 

//   const [todo,setTodo] = useState("");
//   const [todos,setTodos] = useState([]);
//   const [showModal,setShowModal]=useState(false);
//   const [deleteId,setDeleteId] =useState(null);
//   const [showFinished,setshowFinished] =useState(true);

//   useEffect(() =>{
//     // let todoString=localStorage.getItem("todos")
//     // if(todoString){
//     //   let todos=JSON.parse(localStorage.getItem("todos"))
//     //   setTodos(todos)
//     // }

//     axios.get("http://localhost:5000/api/todos")
//     .then(res => setTodos(res.data))
//     .catch(err => console.error(err));


//   },[])
//   // const saveToLS = (newTodos) =>{
//   //   localStorage.setItem("todos",JSON.stringify(newTodos))
//   // }
//   const handleEdit=(e,id) => {
//     let t=todos.filter(i => i.id ===id)
//     setTodo(t[0].todo)

//     let newTodos=todos.filter(item =>{
//       return item.id !==id
//     });
//     setTodos(newTodos)
//     // saveToLS(newTodos)

//     axios.delete(`http://localhost:5000/api/todos/${id}`);
  
    
//   }
//   const handleDelete = (e,id) => {  
//     setDeleteId(id);
//     setShowModal(true);

//    }
//   const confirmDelete=() => {
   
//     // const confirmDelete=window.confirm("Are you sure you want to delete this task ?");
//     // if(confirmDelete){
//     //   let newTodos=todos.filter(item=>{
//     //   return item.id!==id
//     // });
//     // let newTodos=todos.filter((item)=>{
//     // return item.id!==id
//     // setTodos(newTodos)
//     // }
//     axios.delete(`http://localhost:5000/api/todos/${deleteId}`).then(()=>{
//       const newTodos=todos.filter((item) => item.id !== deleteId)
//         setTodos(newTodos);
//         setShowModal(false);
//     // saveToLS(newTodos)
//     })
    
//   };

  
//   const handleAdd=() => {

//     if(!todo.trim()) return;

//     axios.post("http://localhost:5000/api/todos", {todo}).then(res => {
//       setTodos([...todos,res.data]);
//       setTodo("")

//     });
//     // const newTodos=[...todos,{id: uuidv4(),todo,isCompleted:false}];
//     // setTodos(newTodos)
//     // setTodo("")
//     // saveToLS(newTodos)
//   };


//   const toggleFinished=(e) => { 
//     setshowFinished(!showFinished)
//   }

//   const handleChange =(e) => {
//     setTodo(e.target.value)
//   }

// //   const handleCheckbox= (e) => { 
// //     let id= e.target.name;
// //     let index=todos.findIndex(item =>{
// //       return item.id === id;
// //     })
// // //     let newTodos = [...todos];
// // // newTodos[index] = { ...newTodos[index], isCompleted: !newTodos[index].isCompleted };
// // // setTodos(newTodos);
// // // saveToLS(newTodos)

// //     index.isCompleted=!index.isCompleted;

// //     axios.put(`http://localhost:5000/api/todos/${id}`,index).then(() =>{
// //       setTodos(todos.map(t=> t.id === id ? index :t));
// //     });

// //    }

//   const handleCheckbox = (e) => { 
//   const id = e.target.name;
//   const todoItem = todos.find(item => item.id === id);
//   if (!todoItem) return;

//   const updatedTodo = { ...todoItem, isCompleted: !todoItem.isCompleted };

//   axios.put(`http://localhost:5000/api/todos/${id}`, updatedTodo).then(res => {
//     setTodos(todos.map(t => t.id === id ? updatedTodo : t));
//   });
// }

//    const totalTodos=todos.length;
//    const completedTodos=todos.filter(item => item.isCompleted).length;
//    const remainingTodos=totalTodos-completedTodos;
//   return (
//     <>
       
//     <Navbar/>
//       <div className='container mx-auto my-5 rounded-xl p-5 bg-slate-400 min-h-screen '>
//        <div className='addTodo my-5'>
//         <h2 className='text-lg font-bold'>Add a Todo</h2>
//         <input onChange={handleChange} value={todo} type="text" placeholder="Eneter a Todo"  className="bg-white border py-1 rounded w-3/4 my-5"/>
//         <div className="flex items-center my-5 space-x-3">
//   <label className="font-medium">From:</label>
//   <input type="date" className="bg-white border border-gray-300 px-2 py-1 rounded" />

//   <label className="font-medium ml-5">To:</label>
//   <input type="date" className="bg-white border border-gray-300 px-2 py-1 rounded" />

//   <input type="number" className="bg-white border border-gray-300 px-2 py-1 rounded w-15 mx-5" placeholder="0" />
//   <span className="font-medium">Hour</span>
// </div>

        
//         <button onClick={handleAdd} disabled={todo.length <=3} className='bg-blue-800 border-1 cursor-pointer disabled:bg-cyan-900 hover:bg-blue-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-15 my-4 w-1/2 '>Save</button>
//        </div>
//         <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> Show Finished
//         <h2 className='text-lg font-bold my-5'>Your Todos</h2>

//         <div className="stats flex gap-15 m-7 font-semibold">
//           <span>Total Todos: {totalTodos}</span>
//           <span>Completed Todos: {completedTodos}</span>
//           <span>Remaining Todos: {remainingTodos}</span>
//         </div>
//         <div className='todos'>

//           {todos.length === 0 && <div className='m-5'>No Todos to Display</div>}
//           {todos.map(item =>{


//           return(showFinished ? item.isCompleted :!item.isCompleted) && <div key ={item.id} className='todo flex w-1/2 justify-between my-3 '>
//             <input className="mx-3" name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
//             <div className="w-3/4" >{item.todo}</div>
//           <div className="buttons flex h-full">
//             <button onClick={(e) =>{handleEdit(e,item.id)}} className='bg-blue-800 border-black-1 cursor-pointer hover:bg-blue-400 p-2 py-1 text-sm font-bold text-white rounded-md mx-6 '><FaEdit /></button>
//             <button onClick={(e) => {handleDelete(e,item.id)}} className='bg-blue-800 border-black-1 cursor-pointer hover:bg-blue-400 p-2 py-1 text-sm font-bold text-white rounded-md  '><MdDelete />
// </button>
//           </div>
//           </div>

//           })}

//           {showModal && (
//         <div className="fixed inset-0 bg-opacity-40 flex justify-center items-center">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-80">
//             <h2 className="text-lg font-bold mb-4">Confirm Delete</h2>
//             <p className="mb-6">Are you sure you want to delete this task?</p>
//             <div className="flex justify-end space-x-3">
//               <button
//                 onClick={() => setShowModal(false)}
//                 className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded-md"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={confirmDelete}
//                 className="bg-blue-500 hover:bg-red-700 text-white px-4 py-2 rounded-md"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
          
//         </div>
//       </div>
      
//     </>
//   )
// }

// export default App



// App.jsx
import { useState,useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import Todo from './components/Todo.jsx';

// function App() {
//   const isLoggedIn = localStorage.getItem("isLoggedIn"); 

function App() {
  // state version of isLoggedIn
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  


  return (


      <Routes>
      
        <Route path="/" element={isLoggedIn ? <Navigate to="/todo" /> : <Navigate to="/login" />} />
    
        {/* <Route path="/login" setIsLoggedIn={setIsLoggedIn} /> */}
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

        <Route path="/register" element={<Register />} />
  
        <Route path="/todo" element={isLoggedIn ? <Todo /> : <Navigate to="/login" />} />
      </Routes>

    
  );
}

export default App;
