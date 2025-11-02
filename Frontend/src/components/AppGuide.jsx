import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle, 
  Sparkles,
  ListTodo,
  LayoutGrid,
  Plus,
  Edit2,
  Trash2,
  Sun,
  Moon,
  Target,
  Flame,
  Calendar,
  Users,
  CheckCircle2
} from 'lucide-react';

const AppGuide = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Check if user has seen the guide before
    const hasSeenGuide = localStorage.getItem('hasSeenGuide');
    if (!hasSeenGuide) {
      setIsOpen(true);
    }
  }, []);

  const steps = [
    {
      title: 'Welcome to FocusFlow! 🎉',
      description: 'Your powerful todo management app with Eisenhower Matrix prioritization. Let\'s take a quick tour!',
      icon: Sparkles,
      gradient: 'from-purple-600 to-pink-600',
    },
    {
      title: 'Dashboard - List View 📋',
      description: 'The main dashboard shows all your tasks in a list format. Here you can create, edit, and manage your todos with ease.',
      icon: ListTodo,
      gradient: 'from-blue-600 to-cyan-600',
      features: [
        { icon: Plus, text: 'Click + to add new tasks' },
        { icon: Edit2, text: 'Edit tasks inline or with the edit button' },
        { icon: Trash2, text: 'Delete tasks you no longer need' },
        { icon: CheckCircle, text: 'Mark tasks as complete' }
      ]
    },
    {
      title: 'Eisenhower Matrix View 🎯',
      description: 'Organize tasks by urgency and importance using the proven Eisenhower Matrix method.',
      icon: LayoutGrid,
      gradient: 'from-purple-600 to-pink-600',
      features: [
        { icon: Flame, text: 'Do First - Urgent & Important' },
        { icon: Calendar, text: 'Schedule - Not Urgent but Important' },
        { icon: Users, text: 'Delegate - Urgent but Not Important' },
        { icon: Trash2, text: 'Eliminate - Neither Urgent nor Important' }
      ]
    },
    {
      title: 'Priority Levels 🚦',
      description: 'Assign priority levels to your tasks to help the matrix categorize them effectively.',
      icon: Target,
      gradient: 'from-red-600 to-orange-600',
      features: [
        { icon: Target, text: 'High Priority - Critical tasks', color: 'text-red-600 dark:text-red-400' },
        { icon: Target, text: 'Medium Priority - Important tasks', color: 'text-yellow-600 dark:text-yellow-400' },
        { icon: Target, text: 'Low Priority - Nice to have tasks', color: 'text-blue-600 dark:text-blue-400' }
      ]
    },
    {
      title: 'Switch Views & Theme 🎨',
      description: 'Toggle between List and Matrix views, and customize your experience with light/dark themes.',
      icon: Sun,
      gradient: 'from-yellow-500 to-orange-500',
      features: [
        { icon: ListTodo, text: 'List View - Traditional todo list' },
        { icon: LayoutGrid, text: 'Matrix View - Eisenhower prioritization' },
        { icon: Sun, text: 'Light Mode - Bright and clear' },
        { icon: Moon, text: 'Dark Mode - Easy on the eyes' }
      ]
    },
    {
      title: 'You\'re All Set! 🚀',
      description: 'Start organizing your tasks and boost your productivity. You can always access this guide from the help button!',
      icon: CheckCircle2,
      gradient: 'from-green-600 to-emerald-600',
    }
  ];

  const handleClose = () => {
    localStorage.setItem('hasSeenGuide', 'true');
    setIsOpen(false);
    setCurrentStep(0);
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleClose();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    handleClose();
  };

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  return (
    <>
      {/* Help Button - Always visible */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 left-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-shadow z-40"
        title="Show Guide"
      >
        <Sparkles className="h-6 w-6" />
      </motion.button>

      {/* Guide Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                className="backdrop-blur-xl bg-white/95 dark:bg-gray-800/95 rounded-3xl shadow-2xl w-full max-w-2xl border border-white/30 dark:border-gray-700/30 overflow-hidden"
              >
                {/* Header */}
                <div className={`bg-gradient-to-r ${currentStepData.gradient} p-6 text-white relative`}>
                  <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 p-2 rounded-xl hover:bg-white/20 transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                      <Icon className="h-10 w-10" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl font-bold">{currentStepData.title}</h2>
                      <p className="text-white/90 mt-2 text-lg">{currentStepData.description}</p>
                    </div>
                  </div>

                  {/* Progress Dots */}
                  <div className="flex items-center gap-2 justify-center mt-4">
                    {steps.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentStep(index)}
                        className={`transition-all ${
                          index === currentStep
                            ? 'w-8 h-2 bg-white rounded-full'
                            : 'w-2 h-2 bg-white/40 rounded-full hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  {currentStepData.features && (
                    <div className="grid gap-4">
                      {currentStepData.features.map((feature, index) => {
                        const FeatureIcon = feature.icon;
                        return (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/50 dark:to-gray-800/50 p-4 rounded-2xl border border-gray-200 dark:border-gray-700"
                          >
                            <div className={`${feature.color || 'text-purple-600 dark:text-purple-400'}`}>
                              <FeatureIcon className="h-6 w-6" />
                            </div>
                            <p className="font-medium text-gray-800 dark:text-gray-200">
                              {feature.text}
                            </p>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}

                  {!currentStepData.features && (
                    <div className="text-center py-8">
                      <motion.div
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      >
                        <Icon className={`h-24 w-24 mx-auto bg-gradient-to-r ${currentStepData.gradient} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent' }} />
                      </motion.div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                  <div className="flex items-center justify-between gap-4">
                    {/* Previous Button */}
                    <button
                      onClick={handlePrevious}
                      disabled={currentStep === 0}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
                        currentStep === 0
                          ? 'opacity-40 cursor-not-allowed'
                          : 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <ChevronLeft className="h-5 w-5" />
                      Previous
                    </button>

                    {/* Step Counter */}
                    <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                      Step {currentStep + 1} of {steps.length}
                    </div>

                    {/* Next/Finish Button */}
                    <div className="flex gap-2">
                      {currentStep < steps.length - 1 && (
                        <button
                          onClick={handleSkip}
                          className="px-4 py-2 rounded-xl font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                        >
                          Skip
                        </button>
                      )}
                      <button
                        onClick={handleNext}
                        className={`flex items-center gap-2 px-6 py-2 rounded-xl font-medium text-white shadow-lg transition-all bg-gradient-to-r ${currentStepData.gradient} hover:shadow-xl`}
                      >
                        {currentStep === steps.length - 1 ? (
                          <>
                            Get Started
                            <CheckCircle className="h-5 w-5" />
                          </>
                        ) : (
                          <>
                            Next
                            <ChevronRight className="h-5 w-5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default AppGuide;
