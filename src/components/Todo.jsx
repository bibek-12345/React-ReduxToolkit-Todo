import { useSelector } from "react-redux";
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo, marksAsDone } from "../features/todo/todoSlice";

export default function Todo() {
    const todos = useSelector((state) => state.todos);
    console.log(todos);
    const dispatch = useDispatch();

    const clickHandler = (id) => {
        console.log("delete", id)
        dispatch(deleteTodo(id));
    }

    const markDone = (id) => {
        console.log("done");
        dispatch(marksAsDone(id));
    }

    return (
        <>
            <AddForm/>
            <h2>Todo List App</h2>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span style={todo.isDone ? {textDecorationLine: "line-through"} : {}}>
                            {todo.task} 
                        </span>
                        &nbsp; &nbsp;
                        <button onClick={() => clickHandler(todo.id)}>Delete</button>
                        &nbsp; &nbsp;
                        <button onClick={() => markDone(todo.id)}>Done</button>
                    </li>
                ))}
            </ul>
        </>
    )
}



