import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

// Create Todo Context
const TodoContext = createContext();

// API Base URL
const API_URL = 'http://localhost:5000/api/todos';

// Axios instance with default config
const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Custom hook to use todo context
export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};

// Todo Provider Component
export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);

  // Fetch all todos
  const fetchTodos = async () => {
    try {
      setError(null);
      
      const response = await axiosInstance.get('/');
      
      if (response.data.success) {
        setTodos(response.data.todos);
      }
    } catch (err) {
      console.error('Fetch todos error:', err);
      const errorMessage = err.response?.data?.message || 'Failed to fetch todos';
      setError(errorMessage);
    }
  };

  // Add new todo
  const addTodo = async (todoData) => {
    try {
      setError(null);
      
      const response = await axiosInstance.post('/', todoData);
      
      if (response.data.success) {
        setTodos((prevTodos) => [response.data.todo, ...prevTodos]);
        return {
          success: true,
          message: response.data.message,
          todo: response.data.todo,
        };
      }
    } catch (err) {
      console.error('Add todo error:', err);
      const errorMessage = err.response?.data?.message || 'Failed to add todo';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  // Update todo
  const updateTodo = async (id, todoData) => {
    try {
      setError(null);
      
      const response = await axiosInstance.put(`/${id}`, todoData);
      
      if (response.data.success) {
        setTodos((prevTodos) =>
          prevTodos.map((todo) =>
            todo._id === id ? response.data.todo : todo
          )
        );
        return {
          success: true,
          message: response.data.message,
          todo: response.data.todo,
        };
      }
    } catch (err) {
      console.error('Update todo error:', err);
      const errorMessage = err.response?.data?.message || 'Failed to update todo';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      setError(null);
      
      const response = await axiosInstance.delete(`/${id}`);
      
      if (response.data.success) {
        setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== id));
        return {
          success: true,
          message: response.data.message,
        };
      }
    } catch (err) {
      console.error('Delete todo error:', err);
      const errorMessage = err.response?.data?.message || 'Failed to delete todo';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  // Toggle todo completion
  const toggleTodo = async (id) => {
    try {
      setError(null);
      
      const response = await axiosInstance.patch(`/${id}/toggle`);
      
      if (response.data.success) {
        setTodos((prevTodos) =>
          prevTodos.map((todo) =>
            todo._id === id ? response.data.todo : todo
          )
        );
        return {
          success: true,
          message: response.data.message,
          todo: response.data.todo,
        };
      }
    } catch (err) {
      console.error('Toggle todo error:', err);
      const errorMessage = err.response?.data?.message || 'Failed to toggle todo';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  // Clear all todos (for logout)
  const clearTodos = () => {
    setTodos([]);
    setError(null);
  };

  const value = {
    todos,
    error,
    fetchTodos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearTodos,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export default TodoContext;
