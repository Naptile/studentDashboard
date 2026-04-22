import { useState } from "react"

export default function StudentCard({student,onEdit,onDelete}){
    const[edit,setEdit]=useState(false);

    const[draft, setDraft] =useState(student) ;

    const handleSubmit = e =>{
        e.preventDefault();
        onEdit(draft);
        setEdit(false);
    }
    return(
        <div  className="rounded-xl border bg-white p-4 shadow-sm">
        {!edit?(
           <div className="flex justfy-between">
             <div>
                <h3 className="-lg font-semibold">{student.name}</h3>
                <p className="-slate-600 tect-sm ">{student.email}</p>
                <p className="-slate-600 tect-sm "> Age: {student.age}</p>
             </div>
             <div className="flex gap-2">
                <button onClick={()=>setEdit(true)}className="border px-3 py-1 rounded-lg -sm">Edit</button>
                <button onClick={()=>onDelete(student._id)} className="bg-red-600 -white px-3 py-1 rounded-lg -sm">DEL</button>
             </div>
           </div>

        ):(
            <form onSubmit={handleSubmit} >
                <input
                className="border rounded-lg px-3 py-1 w-full" value ={draft.name}
                onChange={e=>setDraft({...draft,name:e.targetvalue})}/>

                <input  className="border rounded-lg px-3 py-1 w-full" value ={draft.email}
                onChange={e=>setDraft({...draft,email:e.targetvalue})} />

                <input  className="border rounded-lg px-3 py-1 w-full" value ={draft.age}
                onChange={e=>setDraft({...draft,age:Number(e.target.value)})} />


                <div>
                    <button className="bg-green-600 text-white px-1 rounded-lg text-sm">Save</button>
                    <button type="button" onClick={()=>setEdit(false)}  className="border px-3 py-1 rounded-lg text-sm">Cancel</button>
                </div>
            </form>
        )}
        
    </div>
    )
}