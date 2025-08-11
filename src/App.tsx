import TaskItem from "./components/taskItem"; 

function App() {
  return (
    <div className="bg-slate-100 min-h-screen p-8 w-screen">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">Task Manager</h1>
        <div className="space-y-4">
          <TaskItem title="یادگیری React" isCompleted={true} />
          <TaskItem title="ساخت پروژه مدیریت وظایف" isCompleted={false} />
          <TaskItem title="خواندن مستندات TypeScript" isCompleted={false} />
        </div>
      </div>
    </div>
  );
}

export default App;
