import {useState , useEffect} from 'react';
import StudentCard from '../components/StudentCard';
import StudentForm from '../components/StudentForm';
import {fetchStudents, createStudent, updateStudent, deleteStudent} from '../lib/api';
export default function Home() {

    const[students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(()=>{
        (async()=>{
            try{
                setLoading(true);
                const data = await fetchStudents();
                setStudents(data);
              
            }catch(e){
                setError(e.message);
            }
            finally{setLoading(false);
            }
        })();
    },[]);
    
    async function handleAdd(student){
      const created = await createStudent(student);
      setStudents(prev=>[created, ...prev]);
    }

    async function handleEdit(st){
        const updated = await updateStudent(st._id, st);                                
        setStudents(prev=>prev.map(s=>s._id===st._id ? updated : s));
    }
    async function handleDelete(id){
        await deleteStudent(id);
        setStudents(prev=>prev.filter(s=>s._id !== id));

    }

    return(
    <main className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Students</h2>
        <StudentForm onSubmit={handleAdd}/>
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {students.map(student=>(
                <StudentCard key={student._id} student={student} onEdit={handleEdit} onDelete={handleDelete}/>
            ))}
        </div>
    </main> 
)
}
