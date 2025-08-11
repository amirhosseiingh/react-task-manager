import { useState, type FormEvent } from "react";
import TaskItem from "./components/taskItem";

const initialTasks = [
  { id: 1, title: "یادگیری React", isCompleted: true },
  { id: 2, title: "ساخت پروژه مدیریت وظایف", isCompleted: false },
  { id: 3, title: "خواندن مستندات TypeScript", isCompleted: false },
];
interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

function App() {
  const [task, setTask] = useState(initialTasks);
  const [newTaskTitle, setNewTaskTitle] = useState<string>("");
  const handleAddTask = (e : FormEvent)=>{
    e.preventDefault()
    if(newTaskTitle.trim() === '') return
    const newTask  : Task= {
      id : Date.now(),
      title : newTaskTitle,
      isCompleted : false
    }
    setTask ([...task , newTask]);
    setNewTaskTitle('')
  }
  return (
    <div className="bg-slate-100 min-h-screen p-8 w-screen">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">Task Manager</h1>
        <form className="flex gap-3 mb-6" onSubmit={handleAddTask}>
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="add a new task ...."
            className="flex flex-grow p-2 border rounded-lg bg-amber-300"
          />
          <button
            className=" border bg-blue-500 px-4 py-2 rounded-lg "
            type="submit"
          >
            ADD New Task
          </button>
        </form>
        <div className="space-y-4">
          {task.map((item) => (
            <TaskItem
              key={item.id}
              title={item.title}
              isCompleted={item.isCompleted}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
