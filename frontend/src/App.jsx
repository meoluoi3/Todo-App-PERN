import { useEffect, useState } from 'react';
import './index.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [description, setDescription] = useState('');

  // --- HÀM 1: Đi móc dữ liệu từ cửa Backend ---
  const getTodos = async () => {
    try {
      const response = await fetch('http://localhost:5000/todos');
      const jsonData = await response.json();
      setTodos(jsonData); // Đưa dữ liệu json lấy được vào biến State để React vẽ lên lưới
    } catch (err) {
      console.error(err.message);
    }
  };

  // --- HÀM 2: Giao hàng đi (Add Todo) ---
  const onSubmitForm = async (e) => {
    e.preventDefault(); // Ngăn máy tự tải lại trang
    try {
      const body = { description };
      await fetch('http://localhost:5000/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      // Góp xong thẻ thì xóa sạch ô nhập và tải lại danh sách
      setDescription('');
      getTodos();
    } catch (err) {
      console.error(err.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await fetch (`http://localhost:5000/todos/${id}`, {
        method: 'DELETE'
      })
      getTodos();
    } catch (err) {
      console.error(err.message);
    }
  };
  // --- HẸN GIỜ (Kỹ Thuật POLLING) ---
  useEffect(() => {
    getTodos(); // Gọi ngay khi vừa tải trình duyệt
    
    // Cái này gọi là Polling: Quay vòng lấy dữ liệu âm thầm mới mỗi 3 giây
    const interval = setInterval(getTodos, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h1 className="title">Todo List</h1>
      
      {/* Khung Gửi Hàng */}
      <form onSubmit={onSubmitForm} className="add-form">
        <input 
          type="text" 
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Bạn muốn làm gì..."
        />
        <button className="add-btn">Add Todo</button>
      </form>

      {/* Hiển thị Khung Hàng (Đọc danh sách) */}
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">
            <span>{todo.description}</span>
            <button className="delete-btn" 
            onClick={() => deleteTodo(todo.id)} >Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
