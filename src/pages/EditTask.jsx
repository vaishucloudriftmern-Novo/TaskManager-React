import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useTaskForm from "../hooks/useTaskForm";
import React from "react"


export default function EditTask() {
const { id } = useParams();
const navigate = useNavigate();
const { values, handleChange, setValues } = useTaskForm({ title: "", description: "" });


useEffect(() => {
const stored = JSON.parse(localStorage.getItem("tasks")) || [];
const task = stored.find((t) => t.id == id);
if (task) setValues(task);
}, [id]);


const handleSubmit = (e) => {
e.preventDefault();
const stored = JSON.parse(localStorage.getItem("tasks")) || [];


const updated = stored.map((t) => (t.id == id ? values : t));


localStorage.setItem("tasks", JSON.stringify(updated));
navigate("/");
};


return (
<div class="p-6">
<h1 class="text-2xl font-bold mb-4">Edit Task</h1>


<form class="space-y-4" onSubmit={handleSubmit}>
<input class="w-full p-2 border" name="title" placeholder="Title" value={values.title} onChange={handleChange} required />
<textarea class="w-full p-2 border" name="description" placeholder="Description" value={values.description} onChange={handleChange} required />
<button class="bg-blue-600 text-white p-2">Update</button>
</form>
</div>
);
}