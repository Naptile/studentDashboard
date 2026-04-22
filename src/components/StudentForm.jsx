import { useState } from "react";
export default function StudentForm( {onSubmit}) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        age: "",
    });
    function handleChange(e) {
        const { name, value } = e.target;
        setForm(f => ({...f,[name]: value}));
    }
//f = previous state of the form
//... copies and pastes the pprevious state of the form
//[name] is the name of the input field that triggered the change event
//value is the new value of the input field

    function handleSubmit(e) {
        e.preventDefault();
       if(!form.name || !form.email || !form.age) {
        alert("Please fill in all fields");
        return;
       }
       onSubmit({...form,age: Number(form.age) });
       setForm({name:"",email:"",age:""})
    }

    return(
        <form onSubmit={handleSubmit}className="rounded-xl border bg-white p-4 flex flex-wrap gap-2">
            <input type="text" 
                name="name" 
                placeholder="Name" 
                value={form.name} 
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 flex-1"/>

            <input type="text" 
                name="email" 
                placeholder="Email" 
                value={form.email} 
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 flex-1"
                />

            <input 
                name="age" 
                placeholder="Age" 
                value={form.age} 
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 w-24"
                />

            <button type="submit" className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700">Add Student</button>
        </form>
    )


}