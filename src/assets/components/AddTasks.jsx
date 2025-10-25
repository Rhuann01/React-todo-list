import { useState } from "react";

function AddTask(props) {
  const [title, setTitle] = useState("");
  const [tarefa, setTarefa] = useState("");

  return (
    <div className="bg-slate-300 p-2 flex-col space-y-2 rounded-md">
      <input
        type="text"
        className="w-full rounded-md p-2"
        name="Titulo"
        placeholder="Titulo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        className="w-full rounded-md p-2"
        name="Titulo"
        placeholder="Tarefa"
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
      />
      <button
        className="w-full p-2 bg-slate-500 rounded-md text-white font-semibold"
        onClick={() => {
          if(!title.trim() || !tarefa.trim()){
            return alert("A tarefa deve ter nome e descrição!!")
          }

          props.OnAddTask(title, tarefa);
          setTarefa("");
          setTitle("");
        }}
      >
        Adcionar
      </button>
    </div>
  );
}

export default AddTask;
