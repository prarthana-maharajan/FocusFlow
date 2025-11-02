import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTodo } from '../context/TodoContext';
import Navbar from '../components/Navbar';
import AppGuide from '../components/AppGuide';
import { 
  AlertCircle, 
  Calendar, 
  Users, 
  Trash2, 
  CheckCircle2,
  Clock,
  Flame,
  Target,
  Plus,
  X,
  Edit2,
  Check
} from 'lucide-react';

const PriorityMatrix = () => {
  const { user } = useAuth();
  const { todos, fetchTodos, addTodo, updateTodo, deleteTodo, toggleTodo } = useTodo();
  const [quadrants, setQuadrants] = useState({
    doFirst: [],
    schedule: [],
    delegate: [],
    eliminate: []
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (user) {
      fetchTodos();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    if (todos.length > 0) {
      categorizeTodos();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todos]);

  const categorizeTodos = () => {
    const now = new Date();
    const urgentThreshold = 2; // Days until due date to be considered urgent

    const categorized = {
      doFirst: [],
      schedule: [],
      delegate: [],
      eliminate: []
    };

    todos.forEach(todo => {
      const isImportant = todo.priority === 'high' || todo.priority === 'medium';
      let isUrgent = false;

      if (todo.dueDate) {
        const dueDate = new Date(todo.dueDate);
        const daysUntilDue = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
        isUrgent = daysUntilDue <= urgentThreshold && daysUntilDue >= 0;
      }

      // Categorize based on Eisenhower Matrix
      if (isUrgent && isImportant) {
        categorized.doFirst.push(todo);
      } else if (!isUrgent && isImportant) {
        categorized.schedule.push(todo);
      } else if (isUrgent && !isImportant) {
        categorized.delegate.push(todo);
      } else {
        categorized.eliminate.push(todo);
      }
    });

    setQuadrants(categorized);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      setMessage({ type: 'error', text: 'Title is required!' });
      return;
    }

    let result;
    if (editingTodo) {
      result = await updateTodo(editingTodo._id, formData);
    } else {
      result = await addTodo(formData);
    }

    if (result.success) {
      setMessage({ type: 'success', text: editingTodo ? 'Todo updated successfully!' : 'Todo added successfully!' });
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: ''
      });
      setTimeout(() => {
        setIsModalOpen(false);
        setEditingTodo(null);
        setMessage({ type: '', text: '' });
      }, 1000);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setFormData({
      title: todo.title,
      description: todo.description || '',
      priority: todo.priority,
      dueDate: todo.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTodo(id);
    }
  };

  const handleToggle = async (id) => {
    await toggleTodo(id);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: ''
    });
    setMessage({ type: '', text: '' });
  };

  const QuadrantCard = ({ title, icon: Icon, color, todos, description, gradient }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 rounded-3xl shadow-2xl p-6 border border-white/30 dark:border-gray-700/30 min-h-[400px]`}
      style={{ backdropFilter: 'blur(16px)' }}
    >
      {/* Header */}
      <div className={`bg-gradient-to-r ${gradient} rounded-2xl p-4 mb-6 shadow-lg`}>
        <div className="flex items-center gap-3 mb-2">
          <Icon className="h-7 w-7 text-white" />
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
        <p className="text-white/90 text-sm font-medium">{description}</p>
      </div>

      {/* Todo List */}
      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
        {todos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <div className="bg-gray-100 dark:bg-gray-700/50 rounded-xl p-6">
              <CheckCircle2 className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-2" />
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                No tasks in this quadrant
              </p>
            </div>
          </motion.div>
        ) : (
          todos.map((todo, index) => (
            <motion.div
              key={todo._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`
                backdrop-blur-sm bg-white/50 dark:bg-gray-700/50 
                rounded-xl p-4 border-l-4 
                hover:shadow-lg transition-all duration-200
                ${todo.completed ? 'opacity-60' : ''}
                ${color}
              `}
            >
              {/* Todo Title */}
              <div className="flex items-start gap-3 mb-2">
                <button
                  onClick={() => handleToggle(todo._id)}
                  className="flex-shrink-0 mt-0.5 hover:scale-110 transition-transform"
                >
                  {todo.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <div className="h-5 w-5 rounded-full border-2 border-gray-400 dark:border-gray-500 hover:border-green-500 transition-colors" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <h4 className={`font-semibold text-gray-800 dark:text-gray-200 ${todo.completed ? 'line-through' : ''}`}>
                    {todo.title}
                  </h4>
                  {todo.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                      {todo.description}
                    </p>
                  )}
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-1 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(todo)}
                    className="p-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(todo._id)}
                    className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Todo Metadata */}
              <div className="flex flex-wrap items-center gap-3 mt-3 text-xs">
                {/* Priority Badge */}
                <span className={`
                  px-2 py-1 rounded-lg font-semibold uppercase tracking-wide
                  ${todo.priority === 'high' 
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' 
                    : todo.priority === 'medium'
                    ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                  }
                `}>
                  {todo.priority}
                </span>

                {/* Due Date */}
                {todo.dueDate && (
                  <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{new Date(todo.dueDate).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Footer Stats */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400 font-medium">
            Total Tasks
          </span>
          <span className="font-bold text-gray-800 dark:text-gray-200 text-lg">
            {todos.length}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm mt-1">
          <span className="text-gray-600 dark:text-gray-400 font-medium">
            Completed
          </span>
          <span className="font-bold text-green-600 dark:text-green-400">
            {todos.filter(t => t.completed).length}
          </span>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 rounded-3xl shadow-2xl p-8 border border-white/30 dark:border-gray-700/30"
            style={{ backdropFilter: 'blur(16px)' }}
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-2xl">
                <Target className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                  Eisenhower Matrix
                </h1>
                <p className="text-gray-600 dark:text-gray-300 text-lg mt-1">
                  Prioritize tasks by urgency and importance
                </p>
              </div>
            </div>
            
            {/* Legend */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-700/30 rounded-xl p-3">
                <Flame className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Urgent</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Due within 2 days</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-700/30 rounded-xl p-3">
                <AlertCircle className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Important</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">High/Medium priority</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-700/30 rounded-xl p-3">
                <Calendar className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Total Tasks</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{todos.length} items</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-700/30 rounded-xl p-3">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Completed</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{todos.filter(t => t.completed).length} done</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quadrant 1: Urgent & Important */}
          <QuadrantCard
            title="Do First"
            icon={Flame}
            color="border-red-500"
            gradient="from-red-600 to-red-500"
            description="Urgent & Important — Do immediately"
            todos={quadrants.doFirst}
          />

          {/* Quadrant 2: Not Urgent but Important */}
          <QuadrantCard
            title="Schedule"
            icon={Calendar}
            color="border-blue-500"
            gradient="from-blue-600 to-blue-500"
            description="Not Urgent but Important — Plan for later"
            todos={quadrants.schedule}
          />

          {/* Quadrant 3: Urgent but Not Important */}
          <QuadrantCard
            title="Delegate"
            icon={Users}
            color="border-yellow-500"
            gradient="from-yellow-600 to-yellow-500"
            description="Urgent but Not Important — Assign to others"
            todos={quadrants.delegate}
          />

          {/* Quadrant 4: Not Urgent & Not Important */}
          <QuadrantCard
            title="Eliminate"
            icon={Trash2}
            color="border-gray-500"
            gradient="from-gray-600 to-gray-500"
            description="Not Urgent & Not Important — Consider removing"
            todos={quadrants.eliminate}
          />
        </div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-gray-600 dark:text-gray-400">
            💡 Tip: Focus on "Do First" tasks, then schedule "Important" ones. Delegate or eliminate the rest!
          </p>
        </motion.div>
      </main>

      {/* Floating Add Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-2xl hover:shadow-purple-500/50 transition-shadow z-40"
      >
        <Plus className="h-8 w-8" />
      </motion.button>

      {/* Add Todo Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="backdrop-blur-xl bg-white/90 dark:bg-gray-800/90 rounded-3xl shadow-2xl p-8 w-full max-w-md border border-white/30 dark:border-gray-700/30">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                    {editingTodo ? 'Edit Todo' : 'Add New Todo'}
                  </h2>
                  <button
                    onClick={handleCloseModal}
                    className="p-2 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    <X className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>

                {/* Message */}
                {message.text && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`mb-4 p-3 rounded-xl ${
                      message.type === 'success'
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                        : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                    }`}
                  >
                    {message.text}
                  </motion.div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                      placeholder="Enter task title..."
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows="3"
                      className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Add details..."
                    />
                  </div>

                  {/* Priority */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Priority
                    </label>
                    <select
                      value={formData.priority}
                      onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>

                  {/* Due Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Due Date
                    </label>
                    <input
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="flex-1 px-4 py-3 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transition-all"
                    >
                      {editingTodo ? 'Update Todo' : 'Add Todo'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.3);
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>

      {/* App Guide */}
      <AppGuide />
    </div>
  );
};

export default PriorityMatrix;
