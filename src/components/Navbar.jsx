import { Link } from "react-router-dom";
import React from "react"


export default function Navbar() {
return (
<nav className="bg-blue-600 text-white p-4 flex justify-between">
<h1 className="text-xl font-bold">Task Manager</h1>
<div className="space-x-4">
<Link to="/">Home</Link>
<Link to="/create">Create Task</Link>
</div>
</nav>
);
}