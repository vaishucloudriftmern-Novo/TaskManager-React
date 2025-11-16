 import { useNavigate } from "react-router-dom";
import useTaskForm from "../hooks/useTaskForm";
import React from "react"


export default function CreateTask() {
const navigate = useNavigate();
const { values, handleChange } = useTaskForm({ title: "", description: "" });


const handleSubmit = (e) => {
e.preventDefault();
const stored = JSON.parse(localStorage.getItem("tasks")) || [];
const newTask = { id: Date.now(), ...values };
localStorage.setItem("tasks", JSON.stringify([...stored, newTask]));
navigate("/");
};


return (
<div class="p-6">
<h1 class="text-2xl font-bold mb-4">Create Task</h1>


<form class="space-y-4" onSubmit={handleSubmit}>
<input class="w-full p-2 border" name="title" placeholder="Title" value={values.title} onChange={handleChange} required />


<textarea class="w-full p-2 border" name="description" placeholder="Description" value={values.description} onChange={handleChange} required />


<button class="bg-blue-600 text-white p-2">Save</button>
</form>
</div>
);
}