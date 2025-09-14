import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../features/todos/todosSlice';

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <div className="flex justify-between items-center bg-gray-100 p-2 rounded mt-2">
      <div
        className={`flex-1 cursor-pointer ${todo.completed ? 'line-through text-gray-500' : ''}`}
        onClick={() => dispatch(toggleTodo(todo.id))}
      >
        {todo.text}
      </div>
      <button
        className="text-red-500 ml-4"
        onClick={() => dispatch(deleteTodo(todo.id))}
      >
        ✖
      </button>
    </div>
  );
}
