interface TaskItemProps {
  title: string;
  isCompleted: boolean;
}

export default function TaskItem({ title, isCompleted }: TaskItemProps) {
  return ( 
    <div className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center">
      <span>{title}</span>
      <span>{isCompleted ? "Done" : "In Process"}</span>
    </div>
  );
}
