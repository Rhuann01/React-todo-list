import { useNavigate, useSearchParams } from "react-router-dom";
import { SquareArrowOutUpLeft } from "lucide-react";

function TaskPage() {
  const navigate = useNavigate();
  const [seachParams] = useSearchParams();
  const title = seachParams.get("title");
  const description = seachParams.get("description");

  return (
    <div className="bg-slate-500 w-screen h-screen flex flex-col items-center  p-6  text-center text-white space-y-2">
      <div className="flex relative  ">
        <button
          className="absolute left-[110%] right-0 top-0 botton-0 text-slate-300"
          onClick={() => {
            navigate("/");
          }}
        >
          <SquareArrowOutUpLeft />
        </button>
        <h1 className="text-lg">
          Detalhes da tarefa <strong>"{title}</strong>"
        </h1>
      </div>

      <div className="w-[500px] bg-slate-400 rounded-md text-start p-2">
        <p>{description}</p>
      </div>

     
    </div>
  );
}

export default TaskPage;
