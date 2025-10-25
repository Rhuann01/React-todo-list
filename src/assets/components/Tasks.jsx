import { ChevronRight, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

 

function Tasks(props) {
  const query = new URLSearchParams()
  const navigate = useNavigate();
 
  function SeeNavigate(task) {
    query.set('title', task.text)
    query.set('description', task.description)
    query.set('horario', task.day)
    navigate(`/task?${query.toString()}`);
  }
  return (
    <ul className="text-center space-y-2 bg-slate-300 p-2 rounded-md shadow">
      {props.task.map((task) => (
        <li key={task.id} className="flex space-x-2">
          <button
            onClick={() => props.onTaskClick(task.id)}
            className={`bg-slate-400 text-white p-2 rounded-md w-full text-left ${
              task.isCompleted && "line-through"
            }`}
          >
            {task.text}
          </button>
          <button className="bg-slate-400 text-white p-2 rounded-md " onClick={()=> SeeNavigate(task)}>
            <ChevronRight />
          </button>
          <button className="bg-slate-400 text-white p-2 rounded-md " onClick={()=> props.OnDeleteTask(task.id)}>
            <Trash2 />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
