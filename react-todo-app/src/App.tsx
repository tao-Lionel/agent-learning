import { useState, useEffect, useRef } from 'react'
import './App.css'

export interface Todo {
  id: number
  text: string
  completed: boolean
  createdAt: number
}

type FilterType = 'all' | 'active' | 'completed'

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('react-todo-app-todos')
    return saved ? JSON.parse(saved) : []
  })
  const [inputText, setInputText] = useState('')
  const [filter, setFilter] = useState<FilterType>('all')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editText, setEditText] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  // 持久化
  useEffect(() => {
    localStorage.setItem('react-todo-app-todos', JSON.stringify(todos))
  }, [todos])

  // 添加
  const addTodo = () => {
    if (inputText.trim() === '') return
    const newTodo: Todo = {
      id: Date.now(),
      text: inputText.trim(),
      completed: false,
      createdAt: Date.now()
    }
    setTodos(prev => [newTodo, ...prev])
    setInputText('')
    inputRef.current?.focus()
  }

  // 删除
  const deleteTodo = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  // 切换完成状态
  const toggleTodo = (id: number) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // 开始编辑
  const startEdit = (todo: Todo) => {
    setEditingId(todo.id)
    setEditText(todo.text)
  }

  // 保存编辑
  const saveEdit = () => {
    if (editingId === null) return
    if (editText.trim() === '') {
      deleteTodo(editingId)
    } else {
      setTodos(prev => prev.map(todo =>
        todo.id === editingId ? { ...todo, text: editText.trim() } : todo
      ))
    }
    setEditingId(null)
  }

  // 取消编辑
  const cancelEdit = () => {
    setEditingId(null)
    setEditText('')
  }

  // 键盘事件
  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') action()
  }

  // 筛选
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  // 统计
  const totalCount = todos.length
  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>✨ 我的待办清单</h1>
          <p className="subtitle">高效管理你的每一天</p>
        </header>

        {/* 输入区域 */}
        <div className="input-section">
          <div className="input-wrapper">
            <input
              ref={inputRef}
              type="text"
              className="todo-input"
              placeholder="添加新的待办事项..."
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => handleKeyDown(e, addTodo)}
            />
            <button className="add-btn" onClick={addTodo}>
              <span>➕</span> 添加
            </button>
          </div>
        </div>

        {/* 统计信息 */}
        <div className="stats">
          <div className="stat-item">
            <span className="stat-number">{totalCount}</span>
            <span className="stat-label">全部</span>
          </div>
          <div className="stat-item active">
            <span className="stat-number">{activeCount}</span>
            <span className="stat-label">进行中</span>
          </div>
          <div className="stat-item completed">
            <span className="stat-number">{completedCount}</span>
            <span className="stat-label">已完成</span>
          </div>
        </div>

        {/* 筛选按钮 */}
        <div className="filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            📋 全部
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            🔄 进行中
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            ✅ 已完成
          </button>
        </div>

        {/* 列表 */}
        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📝</span>
              <p>{filter === 'all' ? '暂无待办事项' : '没有符合条件的事项'}</p>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <div
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                <label className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className="checkmark"></span>
                </label>

                {editingId === todo.id ? (
                  <div className="edit-wrapper">
                    <input
                      type="text"
                      className="edit-input"
                      value={editText}
                      onChange={e => setEditText(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') saveEdit()
                        if (e.key === 'Escape') cancelEdit()
                      }}
                      autoFocus
                    />
                    <button className="save-btn" onClick={saveEdit}>💾</button>
                    <button className="cancel-btn" onClick={cancelEdit}>❌</button>
                  </div>
                ) : (
                  <>
                    <span
                      className="todo-text"
                      onDoubleClick={() => startEdit(todo)}
                    >
                      {todo.text}
                    </span>
                    <div className="todo-actions">
                      <button
                        className="action-btn edit"
                        onClick={() => startEdit(todo)}
                        title="双击或点击编辑"
                      >
                        ✏️
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => deleteTodo(todo.id)}
                        title="删除"
                      >
                        🗑️
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        {/* 清除已完成 */}
        {completedCount > 0 && (
          <button
            className="clear-btn"
            onClick={() => setTodos(prev => prev.filter(t => !t.completed))}
          >
            🧹 清除已完成 ({completedCount})
          </button>
        )}
      </div>
    </div>
  )
}

export default App
