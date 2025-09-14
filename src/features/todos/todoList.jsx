import { useSelector } from 'react-redux';
import TodoItem from '../../components/TodoItem';

export default function TodoList() {
  const todos = useSelector((state) => state.todos);

  if (todos.length === 0) {
    return <p className="mt-4 text-gray-500">No tasks yet. Add one!</p>;
  }

  return (
    <div className="mt-4">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
