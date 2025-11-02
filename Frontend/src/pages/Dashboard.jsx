import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTodo } from '../context/TodoContext';
import Navbar from '../components/Navbar';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';
import AppGuide from '../components/AppGuide';
import { ListTodo, Loader, CheckCircle2, Clock, User, Mail, Phone, Calendar, MapPin, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { user, updateLastVisitedPage } = useAuth();
  const { todos, error: todosError, fetchTodos } = useTodo();

  useEffect(() => {
    // Update last visited page when component mounts
    if (user) {
      updateLastVisitedPage('/dashboard');
      // Fetch todos when user is authenticated
      fetchTodos();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  if (!user) {
    return null;
  }

  // Calculate stats
  const completedTodos = todos.filter(t => t.completed).length;
  const totalTodos = todos.length;
  const pendingTodos = totalTodos - completedTodos;
  const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section with Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 rounded-3xl shadow-2xl p-8 border border-white/30 dark:border-gray-700/30"
            style={{ backdropFilter: 'blur(16px)' }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                  Welcome back, {user.name}! 👋
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  Let's make today productive
                </p>
              </div>
              
              {user.verified && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-xl shadow-lg"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-semibold">Verified Account</span>
                </motion.div>
              )}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="backdrop-blur-sm bg-blue-100/50 dark:bg-blue-900/30 rounded-2xl p-5 border border-blue-300/50 dark:border-blue-700/50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-1">Total Tasks</p>
                    <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{totalTodos}</p>
                  </div>
                  <ListTodo className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="backdrop-blur-sm bg-green-100/50 dark:bg-green-900/30 rounded-2xl p-5 border border-green-300/50 dark:border-green-700/50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-300 mb-1">Completed</p>
                    <p className="text-3xl font-bold text-green-900 dark:text-green-100">{completedTodos}</p>
                  </div>
                  <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="backdrop-blur-sm bg-orange-100/50 dark:bg-orange-900/30 rounded-2xl p-5 border border-orange-300/50 dark:border-orange-700/50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-700 dark:text-orange-300 mb-1">Pending</p>
                    <p className="text-3xl font-bold text-orange-900 dark:text-orange-100">{pendingTodos}</p>
                  </div>
                  <Clock className="h-10 w-10 text-orange-600 dark:text-orange-400" />
                </div>
              </motion.div>
            </div>

            {/* Progress Bar */}
            {totalTodos > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Overall Progress</span>
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{completionRate}%</span>
                </div>
                <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${completionRate}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
        {/* Welcome Section */}
        <div className="card mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                Welcome back, {user.name}! 👋
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                You last visited: <span className="font-semibold text-primary-600 dark:text-primary-400">{user.lastVisitedPage}</span>
              </p>
            </div>
            {user.verified && (
              <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 px-3 py-2 rounded-lg">
                <CheckCircle className="h-5 w-5" />
                <span className="text-sm font-medium">Verified</span>
              </div>
            )}
          </div>
        </div>

        {/* User Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Profile Information */}
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <User className="h-5 w-5 text-primary-600" />
              Profile Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg">
                  <User className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Full Name</p>
                  <p className="font-medium">{user.name}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg">
                  <Mail className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg">
                  <Phone className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                  <p className="font-medium">{user.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary-600" />
              Account Details
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg">
                  <Calendar className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Member Since</p>
                  <p className="font-medium">
                    {new Date(user.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg">
                  <MapPin className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Last Visited Page</p>
                  <p className="font-medium">{user.lastVisitedPage}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Account Status</p>
                  <p className="font-medium">
                    {user.verified ? (
                      <span className="text-green-600 dark:text-green-400">Verified ✓</span>
                    ) : (
                      <span className="text-yellow-600 dark:text-yellow-400">Pending Verification</span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Todo Management Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 rounded-3xl shadow-2xl p-6 border border-white/30 dark:border-gray-700/30"
            style={{ backdropFilter: 'blur(16px)' }}
          >
            {/* Error Display */}
            {todosError && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-6 backdrop-blur-sm bg-red-100/80 dark:bg-red-900/40 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 px-5 py-4 rounded-2xl"
              >
                <p className="font-medium">{todosError}</p>
              </motion.div>
            )}

            {/* Todo Form */}
            <TodoForm />

            {/* Empty State */}
            {todos.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <ListTodo className="h-20 w-20 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                </motion.div>
                <h4 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">
                  No tasks yet
                </h4>
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  Create your first task to get started! ✨
                </p>
              </motion.div>
            )}

            {/* Todo List */}
            {todos.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="space-y-4"
              >
                {todos.map((todo, index) => (
                  <motion.div
                    key={todo._id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <TodoItem todo={todo} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>
      </main>

      {/* App Guide */}
      <AppGuide />
    </div>
  );
};

export default Dashboard;
