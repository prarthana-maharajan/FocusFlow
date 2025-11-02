import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTodo } from '../context/TodoContext';
import { Check, Clock, Edit2, Trash2, X } from 'lucide-react';

const TodoItem = ({ todo }) => {
  const { updateTodo, deleteTodo, toggleTodo } = useTodo();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: todo.title,
    description: todo.description,
    priority: todo.priority,
    dueDate: todo.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Priority color mapping
  const priorityColors = {
    low: 'bg-green-100 text-green-800 border-green-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    high: 'bg-red-100 text-red-800 border-red-300',
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle edit submit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const todoData = {
      ...formData,
      dueDate: formData.dueDate || undefined,
    };

    const result = await updateTodo(todo._id, todoData);

    setIsSubmitting(false);

    if (result.success) {
      setIsEditing(false);
      setErrors({});
    }
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setFormData({
      title: todo.title,
      description: todo.description,
      priority: todo.priority,
      dueDate: todo.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : '',
    });
    setErrors({});
    setIsEditing(false);
  };

  // Handle toggle completion
  const handleToggle = async () => {
    await toggleTodo(todo._id);
  };

  // Handle delete
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      await deleteTodo(todo._id);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  // Check if overdue
  const isOverdue = () => {
    if (!todo.dueDate || todo.completed) return false;
    return new Date(todo.dueDate) < new Date();
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, x: -100 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      whileHover={{ scale: 1.02 }}
      className={`backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 rounded-2xl shadow-xl border transition-all duration-300 ${
        todo.completed 
          ? 'border-green-500/50 dark:border-green-400/50' 
          : isOverdue() 
          ? 'border-red-500/50 dark:border-red-400/50' 
          : 'border-blue-500/50 dark:border-blue-400/50'
      }`}
      style={{
        backdropFilter: 'blur(16px)',
      }}
    >
      {!isEditing ? (
        // View Mode
        <div className="p-5">
          <div className="flex items-start gap-3">
            {/* Checkbox */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleToggle}
              className={`mt-1 flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all shadow-sm ${
                todo.completed
                  ? 'bg-gradient-to-br from-green-500 to-emerald-600 border-green-500'
                  : 'border-gray-400 dark:border-gray-500 hover:border-green-500 dark:hover:border-green-400 bg-white/50 dark:bg-gray-700/50'
              }`}
            >
              {todo.completed && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Check size={16} className="text-white" />
                </motion.div>
              )}
            </motion.button>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h4
                className={`font-semibold text-lg mb-1 transition-all ${
                  todo.completed 
                    ? 'line-through text-gray-500 dark:text-gray-400' 
                    : 'text-gray-800 dark:text-gray-100'
                }`}
              >
                {todo.title}
              </h4>
              <p
                className={`text-sm mb-3 transition-all ${
                  todo.completed 
                    ? 'line-through text-gray-400 dark:text-gray-500' 
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                {todo.description}
              </p>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Priority Badge */}
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-xl border backdrop-blur-sm shadow-sm ${
                    priorityColors[todo.priority]
                  }`}
                >
                  {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                </motion.span>

                {/* Due Date */}
                {todo.dueDate && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15 }}
                    className={`text-xs font-medium flex items-center gap-1 px-3 py-1.5 rounded-xl backdrop-blur-sm shadow-sm ${
                      isOverdue()
                        ? 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300 border border-red-300 dark:border-red-700'
                        : 'bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <Clock size={12} />
                    {formatDate(todo.dueDate)}
                  </motion.span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 flex-shrink-0">
              <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsEditing(true)}
                className="p-2.5 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-xl transition-all backdrop-blur-sm"
                title="Edit"
              >
                <Edit2 size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleDelete}
                className="p-2.5 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-xl transition-all backdrop-blur-sm"
                title="Delete"
              >
                <Trash2 size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      ) : (
        // Edit Mode
        <AnimatePresence>
          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleEditSubmit}
            className="p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-lg bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                Edit Todo
              </h4>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={handleCancelEdit}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              >
                <X size={20} />
              </motion.button>
            </div>

            {/* Title Input */}
            <div className="mb-3">
              <label htmlFor={`title-${todo._id}`} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Title
              </label>
              <input
                type="text"
                id={`title-${todo._id}`}
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 text-sm bg-white/50 dark:bg-gray-900/50 border backdrop-blur-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                  errors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                } text-gray-900 dark:text-white`}
              />
              {errors.title && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 text-xs text-red-500"
                >
                  {errors.title}
                </motion.p>
              )}
            </div>

            {/* Description Input */}
            <div className="mb-3">
              <label htmlFor={`description-${todo._id}`} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea
                id={`description-${todo._id}`}
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="2"
                className={`w-full px-4 py-2.5 text-sm bg-white/50 dark:bg-gray-900/50 border backdrop-blur-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all ${
                  errors.description ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                } text-gray-900 dark:text-white`}
              />
              {errors.description && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 text-xs text-red-500"
                >
                  {errors.description}
                </motion.p>
              )}
            </div>

            {/* Priority and Due Date */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label htmlFor={`priority-${todo._id}`} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Priority
                </label>
                <select
                  id={`priority-${todo._id}`}
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-sm bg-white/50 dark:bg-gray-900/50 border border-gray-300 dark:border-gray-600 backdrop-blur-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white transition-all"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label htmlFor={`dueDate-${todo._id}`} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  id={`dueDate-${todo._id}`}
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2.5 text-sm bg-white/50 dark:bg-gray-900/50 border border-gray-300 dark:border-gray-600 backdrop-blur-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white transition-all"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-2.5 px-4 rounded-xl text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isSubmitting ? 'Saving...' : 'Save'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={handleCancelEdit}
                className="flex-1 bg-white/50 dark:bg-gray-700/50 hover:bg-white/70 dark:hover:bg-gray-700/70 text-gray-700 dark:text-gray-300 font-medium py-2.5 px-4 rounded-xl text-sm transition-all duration-200 backdrop-blur-sm border border-gray-300 dark:border-gray-600"
              >
                Cancel
              </motion.button>
            </div>
          </motion.form>
        </AnimatePresence>
      )}
    </motion.div>
  );
};

export default TodoItem;
