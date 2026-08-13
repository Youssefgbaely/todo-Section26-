
import { useState } from 'react';
import TodoTask from '../TodoTask';

export default function TodoList() {

    const [task] = useState([{ name: "walk", id:1 }, { name: "play", id:2 }])
    return (
        <>
            {
                task.map((task) => {
                    return <TodoTask key={task.id} taskName={task.name}/>
                })
            }
        </>

    )
}
