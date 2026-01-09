import { prisma } from '@/db';
import Link from 'next/link'
import { TodoItem } from './components/Todoitem';


function getTodos() {
  return prisma.todo.findMany()
}

async function toggleTodo(id: string, complete: boolean) {
  'use server'

  await prisma.todo.update({where: {id}, data: {complete}})

  // console.log("Toggling todo", id, complete)
}
export default async function Home() {

  const todos = await getTodos();
  // await prisma.todo.create({data: {title: 'test todo from server component', complete: false}})
  return <>
    <header className="flex justify-between items-center mb-4 ">
      <h1 className="text-2xl">My Todo App</h1>
      <Link className='border border-slate-300 text-slate300 px-2 py-1 rounded hover:bg-slate-700 focus-within:bg-slate-700 outline-none' href="/new">New Todo</Link>
    </header>
    <ul className='pl-4'>
      {todos.map(todo =>
        <TodoItem key={todo.id} {...todo} toggleTodo={toggleTodo} />
      )}
    </ul>
  </>;
}