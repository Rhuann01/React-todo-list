import { useEffect, useState } from "react";
import AddTask from "./assets/components/AddTasks";
import Tasks from "./assets/components/Tasks";
import { v4 } from "uuid";

function App() {
  const [task, setTask] = useState(JSON.parse(localStorage.getItem("TASK")) || [] );

  useEffect(()=> {
    localStorage.setItem("TASK", JSON.stringify(task))
  }, [task])

  function onTaskClick(taskID) {
    const newTasks = task.map((task) => {
      if (task.id === taskID) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTask(newTasks);
  }

  function OnDeleteTask(TaskID) {
    const newTask = task.filter((t) => t.id !== TaskID);
    setTask(newTask);
  }

  function OnAddTask(title, description) {
    const newTask = {
      id: v4(),
      text: title,
      description: description,
      day: "15 de outubro",
      reminder: true,
      isCompleted: false,
    };

    setTask([...task, newTask]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6  text-center">
      <div className="w-[500px] space-y-2">
        <h1 className="text-[#fff] text-3xl font-bold text-center ">
          Gerenciador de tarefas
        </h1>
        <AddTask OnAddTask={OnAddTask} />
        <Tasks
          task={task}
          onTaskClick={onTaskClick}
          OnDeleteTask={OnDeleteTask}
        />
      </div>
    </div>
  );
}

export default App;
