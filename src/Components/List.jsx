import React, { useState } from "react";
import Task from "./Task";

export default function List() {
  const [input, setInput] = useState("");
  const [select, setSelect] = useState("all");
  const [tasks, setTasks] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    setTasks([...tasks, { message: input, status: "pending" }]);
    setInput("");
  };
  const handleStatus = (idx, status) => {
    const newTasks = tasks?.map((task,index)=>{
      if(idx==index){
        return {...task,status}
      }
      return task
    })
    setTasks(newTasks)
  };
  const items = tasks?.filter((task)=>{
    if(select=='pending' && task.status!='pending'){
      return false
    }
     if(select=='failed' && task.status!='failed'){
      return false
    }
     if(select=='success' && task.status!='success'){
      return false
    }
    return true
  }).map((task,index)=>(
    <Task key={index} message={task.message} handleStatus={handleStatus} index={index} status={task.status}/>
  ))
  return (
    <div>
      <form
        onSubmit={handleSubmit}
        style={{ boxShadow: "0 0 10px 10px rgba(123,0,0,.1)" }}
        className="flex flex-col gap-7 justify-start items-center px-10 py-1 rounded-2xl h-[320px] w-[500px] mx-auto my-7"
      >
        <h1 className="font-bold text-2xl">To Do List</h1>
        <input
          placeholder="Enter Your Task..."
          style={{ boxShadow: "0 0 7px 7px rgba(0,0,0,.1)" }}
          type="text"
          name=""
          id=""
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-[100%] rounded-2xl h-[40px] p-3 outline-0 font-bold"
        />
        <select
          name=""
          id=""
          value={select}
          onChange={(e) => setSelect(e.target.value)}
          className="w-[100%] rounded-2xl h-[40px]  outline-0 font-bold px-3 "
          style={{ boxShadow: "0 0 7px 7px rgba(0,0,0,.1)" }}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="success">Success</option>
          <option value="failed">Failed</option>
        </select>
        <button
          className="bg-green-500 text-white font-bold w-[50%] py-3 rounded-2xl cursor-pointer"
          type="submit"
        >
          Add
        </button>
      </form>
      {items}
    </div>
  );
}
