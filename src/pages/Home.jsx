import { useEffect, useState } from "react";
import Navbar from "../components/Navbar"
import TaskTable from "../components/TaskTable";
import Pagination from "../components/Pagination";
import React from "react"


export default function Home() {
const [tasks, setTasks] = useState([]);
const [search, setSearch] = useState("");
const [page, setPage] = useState(1);
const itemsPerPage = 5;


useEffect(() => {
const saved = JSON.parse(localStorage.getItem("tasks")) || [];
setTasks(saved);
}, []);


const deleteTask = (id) => {
const filtered = tasks.filter((t) => t.id !== id);
setTasks(filtered);
localStorage.setItem("tasks", JSON.stringify(filtered));
};


const filtered = tasks.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));


const totalPages = Math.ceil(filtered.length / itemsPerPage);
const visible = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);


return (
<div className="p-6">
<h1 className="text-2xl font-bold mb-4">All Tasks</h1>


<input className="p-2 border w-full mb-3" placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} />


<TaskTable tasks={visible} deleteTask={deleteTask} />
<Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
</div>
);
}