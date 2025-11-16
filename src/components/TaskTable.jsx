import { Link } from "react-router-dom";
import React from "react"


export default function TaskTable({ tasks, deleteTask }) {
return (
<table className="w-full bg-white shadow mt-4">
<thead>
<tr className="bg-gray-200 text-left">
<th className="p-2">Title</th>
<th className="p-2">Description</th>
<th className="p-2">Actions</th>
</tr>
</thead>
<tbody>
{tasks.map((t) => (
<tr key={t.id} className="border-b">
<td className="p-2">{t.title}</td>
<td className="p-2">{t.description}</td>
<td className="p-2 space-x-2">
<Link className="text-blue-600" to={`/edit/${t.id}`}>Edit</Link>
<button className="text-red-600" onClick={() => deleteTask(t.id)}>Delete</button>
</td>
</tr>
))}
</tbody>
</table>
);
}