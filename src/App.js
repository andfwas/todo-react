import logo from './logo.svg';
import './App.css';
import { useState, useCallback, useEffect } from 'react'

const App = () => {

  const [newTodo, setNewTodo] = useState('')
  const [todos, setTodos] = useState([])

  const onNewTodoChange = useCallback((e) => {
    setNewTodo(e.target.value)
  }, [])

  const formSubmitted = useCallback((e) => {
    e.preventDefault()
    if (!newTodo.trim()) return
    setTodos([
      ...todos,
      {
        id: Date.now(),
        content: newTodo,
        done: false,
      }
    ])
    setNewTodo('')
  }, [newTodo, todos])

  useEffect(() => {
  }, [todos])

  const removeCompletedItems = () => {
    let newTodos = todos.filter(todo => !todo.done)
    setTodos(newTodos)
  }

  const toggleDone = useCallback((todo, i) => () => {
    console.log('toggleDone')
    let newTodos = todos.slice()
    newTodos.splice(i, 1, {
      ...todo,
      done: !todo.done
    })
    setTodos(newTodos)
  }, [todos])

  const markAllComplete = () => {
    let newTodos = todos.slice()
    newTodos.map(todo => todo.done = true)
    setTodos(newTodos)
  }

  return (
  <div className="App">
    <header className="App-header">
      <img src={logo} className="App-logo" alt="logo" />
      <h1 className="page-title">React Todo</h1>
    </header>
    <div id='newtodo'>
      <form autoComplete='off' onSubmit={formSubmitted}>
        <label>Enter a Todo</label>
        <input 
          id="newTodo"
          name="newTodo"
          value={newTodo}
          onChange={onNewTodoChange}
      />
      <span className='mainButtons'>
        <button id="add-todo-button">Add Todo</button>
        <button 
          className={todos.length < 2 ? 'hidden' : 'mark-all-complete' }
          onClick={markAllComplete}
        >Complete All Todos
        </button>
        <button
          className={todos.length < 1 ? 'hidden' : '' }
          id="removeDoneTodos" onClick={removeCompletedItems}
        >Remove Completed Items
        </button>
      </span>
      </form>
      <ul id="todos" >
        {todos.map((todo, i) => (
          <span key={todo.id} className='todoContainer'>
            <input 
              type="checkbox"
              checked={todo.done}
              className='deleteCheckbox'
              onChange={toggleDone(todo, i)}
            />            
            <li className={todo.done ? 'todo done' : 'todo'}>{todo.content}</li>
          </span>
        ))}
      </ul>
    </div>
  </div>
  )
}
export default App;