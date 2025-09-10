import React from "react";
import { useState } from "react";
import { useTodo } from "../contexts/TodoContext";
function TodoForm() {
  const [todo, setTodo] = useState("");
  const { addTodo } = useTodo();
  const add = (e) => {
    e.preventDefault();
    if (!todo) return;
    addTodo({ todo, completed: false });
    setTodo("");
  };
  return (
    <form onSubmit={add} className='flex'>
      <input
        type='text'
        placeholder='Write Todo...'
        className='w-full border-2 border-gray-400 rounded-l-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 bg-white transition-all duration-200'
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button
        type='submit'
        className='rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0'>
        Add
      </button>
    </form>
  );
}

export default TodoForm;
