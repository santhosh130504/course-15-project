import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';
import StickyWall from './StickyWall';
import KanbanBoard from './KanbanBoard';
import CalendarView from './CalendarView';
import ArchiveView from './ArchiveView';
import CategoryView from './CategoryView';
import TaskDetailSidebar from './TaskDetailSidebar';
import AddCategoryModal from './AddCategoryModal';
import SubscriptionModal from './SubscriptionModal';
import taskService from '../services/taskService';
import categoryService from '../services/categoryService';
import tagService from '../services/tagService';
import subscriptionService from '../services/subscriptionService';
import './Dashboard.css';
//Main application hub with sidebar navigation, multiple view modes,
//  task filtering, sorting, and subscription management.
function Dashboard() {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState('kanban-board');
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  const [showTaskDetail, setShowTaskDetail] = useState(false);
  const [showAddListModal, setShowAddListModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [sortBy, setSortBy] = useState('priority'); // New: sorting state
  const [searchQuery, setSearchQuery] = useState(''); // New: search state
  const [statusFilter, setStatusFilter] = useState('all'); // New: status filter
  const [newTaskCategoryId, setNewTaskCategoryId] = useState(null); // Track category for new tasks
  const [previousFilter, setPreviousFilter] = useState('all'); // Track previous filter
  const [subscriptionInfo, setSubscriptionInfo] = useState(null); // Subscription information

  useEffect(() => {
    if (user && user.userId) {
      // Load all tasks by default (including archived)
      loadAllTasksIncludingArchived();
      // Load subscription status
      loadSubscriptionStatus();
    }
  }, [user]);

  const loadSubscriptionStatus = async () => {
    try {
      const subInfo = await subscriptionService.getSubscriptionStatus(user.userId);
      setSubscriptionInfo(subInfo);
    } catch (error) {
      console.error('Error loading subscription status:', error);
    }
  };

  // Fetch tasks based on filter selection
  useEffect(() => {
    if (!user || !user.userId) return;

    if (statusFilter === 'all' && previousFilter !== 'all') {
      // Switching TO "All Tasks" - load both active and archived
      loadAllTasksIncludingArchived();
      setPreviousFilter('all');
    } else if (statusFilter === 'archived' && previousFilter !== 'archived') {
      // Switching TO archived filter
      loadArchivedTasks();
      setPreviousFilter('archived');
    } else if (statusFilter !== 'archived' && statusFilter !== 'all' && (previousFilter === 'archived' || previousFilter === 'all')) {
      // Switching FROM archived/all to specific status filter - load only active tasks
      loadData();
      setPreviousFilter(statusFilter);
    } else if (previousFilter !== statusFilter) {
      // Just update the previous filter without reloading data
      setPreviousFilter(statusFilter);
    }
  }, [statusFilter]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [tasksData, categoriesData, tagsData] = await Promise.all([
        taskService.getAllTasks(user.userId),
        categoryService.getAllCategories(user.userId).catch(() => []),
        tagService.getAllTags(user.userId).catch(() => [])
      ]);

      // Calculate task counts for each category
      const categoriesWithCounts = categoriesData.map(category => ({
        ...category,
        taskCount: tasksData.filter(task => task.categoryId === category.id).length
      }));

      setTasks(tasksData);
      setCategories(categoriesWithCounts);
      setTags(tagsData);
      setError('');
    } catch (err) {
      console.error('Error loading data:', err);
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const loadArchivedTasks = async () => {
    try {
      setLoading(true);
      const [archivedTasksData, categoriesData, tagsData] = await Promise.all([
        taskService.getArchivedTasks(user.userId),
        categoryService.getAllCategories(user.userId).catch(() => []),
        tagService.getAllTags(user.userId).catch(() => [])
      ]);

      // Calculate task counts for each category
      const categoriesWithCounts = categoriesData.map(category => ({
        ...category,
        taskCount: archivedTasksData.filter(task => task.categoryId === category.id).length
      }));

      setTasks(archivedTasksData);
      setCategories(categoriesWithCounts);
      setTags(tagsData);
      setError('');
    } catch (err) {
      console.error('Error loading archived tasks:', err);
      setError('Failed to load archived tasks');
    } finally {
      setLoading(false);
    }
  };

  const loadAllTasksIncludingArchived = async () => {
    try {
      setLoading(true);
      const [activeTasksData, archivedTasksData, categoriesData, tagsData] = await Promise.all([
        taskService.getAllTasks(user.userId),
        taskService.getArchivedTasks(user.userId),
        categoryService.getAllCategories(user.userId).catch(() => []),
        tagService.getAllTags(user.userId).catch(() => [])
      ]);

      // Combine active and archived tasks
      const allTasksData = [...activeTasksData, ...archivedTasksData];

      // Calculate task counts for each category
      const categoriesWithCounts = categoriesData.map(category => ({
        ...category,
        taskCount: allTasksData.filter(task => task.categoryId === category.id).length
      }));

      setTasks(allTasksData);
      setCategories(categoriesWithCounts);
      setTags(tagsData);
      setError('');
    } catch (err) {
      console.error('Error loading all tasks:', err);
      setError('Failed to load all tasks');
    } finally {
      setLoading(false);
    }
  };

  // Calculate task counts for sidebar
  const calculateTaskCounts = () => {
    // Use local date to avoid timezone issues
    const getLocalDateString = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = getLocalDateString(today);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = getLocalDateString(tomorrow);

    const endOfWeek = new Date(today);
    endOfWeek.setDate(endOfWeek.getDate() + 7);

    // Upcoming count (today + tomorrow + this week)
    const todayCount = tasks.filter(task => task.dueDate === todayStr).length;
    const tomorrowCount = tasks.filter(task => task.dueDate === tomorrowStr).length;
    const thisWeekCount = tasks.filter(task => {
      if (!task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      return taskDate > tomorrow && taskDate <= endOfWeek;
    }).length;
    const upcomingCount = todayCount + tomorrowCount + thisWeekCount;

    // Assigned to me count (tasks where assignedTo matches current user)
    const assignedCount = tasks.filter(task => task.assignedTo === user?.userId).length;

    return {
      upcoming: upcomingCount,
      assigned: assignedCount
    };
  };

  const taskCounts = calculateTaskCounts();

  // Sort and filter tasks
  const getSortedAndFilteredTasks = () => {
    let filteredTasks = tasks;

    // Apply search filter
    if (searchQuery.trim()) {
      filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply status filter
    // Note:
    // - When statusFilter is 'all', tasks array contains both active AND archived tasks
    // - When statusFilter is 'archived', tasks array contains only archived tasks
    // - When statusFilter is specific status, tasks array contains only active tasks
    if (statusFilter === 'all') {
      // Show all tasks (both active and archived) - no filtering needed
    } else if (statusFilter === 'archived') {
      // Already showing archived tasks from loadArchivedTasks() - no filtering needed
    } else {
      // Filter by specific status (PENDING, IN_PROGRESS, COMPLETED)
      // Only show tasks with that status (archived tasks are already excluded from loadData())
      filteredTasks = filteredTasks.filter(task => task.status === statusFilter);
    }

    // Apply sorting
    const sortedTasks = [...filteredTasks].sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3 };
          return (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4);
        case 'dueDate':
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        case 'title':
          return (a.title || '').localeCompare(b.title || '');
        case 'createdAt':
          return new Date(b.createdAt) - new Date(a.createdAt);
        default:
          return 0;
      }
    });

    return sortedTasks;
  };

  const sortedTasks = getSortedAndFilteredTasks();

  // Smart reload function that loads correct data based on current filter
  const handleReload = async () => {
    if (statusFilter === 'archived') {
      await loadArchivedTasks();
    } else if (statusFilter === 'all') {
      await loadAllTasksIncludingArchived();
    } else {
      await loadData();
    }
  };

  const handleTaskClick = (task, categoryId = null) => {
    // Check if creating new task and if user has reached limit (only for FREE users)
    if (!task) {
      const activeTaskCount = tasks.filter(t => !t.archived).length;

      // Check if user has active subscription
      const hasActiveSub = subscriptionInfo?.hasActiveSubscription || false;

      if (!hasActiveSub && activeTaskCount >= 5) {
        setShowSubscriptionModal(true);
        return;
      }
    }
    setSelectedTask(task);
    setNewTaskCategoryId(categoryId); // Set category ID for new tasks
    setShowTaskDetail(true);
  };

  // Handler for calendar view - switches to board view then opens task
  const handleCalendarTaskClick = (task, categoryId = null) => {
    if (task) {
      // Switch to board view first
      setActiveView('kanban-board');
      // Small delay to ensure view has switched before opening task
      setTimeout(() => {
        handleTaskClick(task, categoryId);
      }, 100);
    } else {
      // For new tasks, just use normal handler
      handleTaskClick(task, categoryId);
    }
  };

  const handleSaveTask = async (taskData) => {
    try {
      if (selectedTask) {
        await taskService.updateTask(selectedTask.id, taskData);
      } else {
        await taskService.createTask({ ...taskData, userId: user.userId });
      }
      // Reload appropriate data based on current view
      await handleReload();
      setShowTaskDetail(false);
      setSelectedTask(null);
    } catch (err) {
      console.error('Error saving task:', err);

      // Check if it's a task limit error
      const errorMessage = err.response?.data?.message || '';
      if (errorMessage.includes('Exceeded task limit') ||
          errorMessage.includes('Task limit reached') ||
          errorMessage.includes('Subscribe to create more tasks')) {
        setShowTaskDetail(false);
        setError(''); // Clear any previous errors
        setShowSubscriptionModal(true);
      } else {
        setError(errorMessage || 'Failed to save task');
      }
    }
  };

  const handleSubscribe = async () => {
    try {
      // Simulate payment success and activate subscription
      const updatedUser = await subscriptionService.activateSubscription(user.userId);

      // Reload subscription status
      await loadSubscriptionStatus();

      // Close modal
      setShowSubscriptionModal(false);

      // Show success message
      alert('🎉 Subscription activated successfully! You now have unlimited tasks for 30 days.');
    } catch (error) {
      console.error('Subscription activation failed:', error);
      alert('Failed to activate subscription. Please try again.');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      // Archive instead of delete for future reference
      await taskService.archiveTask(taskId);
      // Reload appropriate data based on current view
      if (statusFilter === 'archived') {
        await loadArchivedTasks();
      } else if (statusFilter === 'all') {
        await loadAllTasksIncludingArchived();
      } else {
        await loadData();
      }
      setShowTaskDetail(false);
      setSelectedTask(null);
    } catch (err) {
      console.error('Error archiving task:', err);
      setError('Failed to archive task');
    }
  };

  const handleViewChange = (view) => {
    setActiveView(view);
    // Load appropriate data when switching views
    if (view === 'archive') {
      setStatusFilter('archived');
    } else if (view === 'kanban-board' || view === 'sticky-wall') {
      // If coming from archive view, reset to show all active tasks
      if (statusFilter === 'archived') {
        setStatusFilter('all');
      }
    }
  };

  const handleAddList = () => {
    setShowAddListModal(true);
  };

  const handleSaveCategory = async (categoryData) => {
    try {
      await categoryService.createCategory({ ...categoryData, userId: user.userId });
      await loadData();
      setShowAddListModal(false);
    } catch (err) {
      console.error('Error creating category:', err);
      setError('Failed to create list');
    }
  };

  const handleDeleteList = async (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    const confirmMessage = `Delete list "${category?.name}"? This will remove the list but tasks will not be deleted.`;

    if (!window.confirm(confirmMessage)) {
      return;
    }

    try {
      await categoryService.deleteCategory(categoryId);
      await loadData();

      // If currently viewing the deleted list, switch to sticky-wall
      if (activeView === `list-${categoryId}`) {
        setActiveView('sticky-wall');
      }
    } catch (err) {
      console.error('Error deleting category:', err);
      setError('Failed to delete list');
    }
  };

  const renderMainContent = () => {
    if (loading) {
      return <div className="view-placeholder">Loading...</div>;
    }

    switch (activeView) {
      case 'kanban-board':
        return <KanbanBoard tasks={sortedTasks} onTaskClick={handleTaskClick} onReload={handleReload} />;
      case 'sticky-wall':
        return <StickyWall tasks={sortedTasks} onTaskClick={handleTaskClick} onReload={handleReload} />;
      case 'calendar':
        return <CalendarView tasks={sortedTasks} onTaskClick={handleCalendarTaskClick} onReload={handleReload} />;
      case 'archive':
        return <ArchiveView tasks={sortedTasks} onTaskClick={handleTaskClick} onReload={handleReload} />;
      default:
        if (activeView.startsWith('list-')) {
          const categoryId = parseInt(activeView.replace('list-', ''));
          const category = categories.find(c => c.id === categoryId);
          const categoryTasks = sortedTasks.filter(t => t.categoryId === categoryId);
          return <CategoryView category={category} tasks={categoryTasks} onTaskClick={handleTaskClick} onReload={handleReload} />;
        }
        return <KanbanBoard tasks={sortedTasks} onTaskClick={handleTaskClick} onReload={handleReload} />;
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar
        activeView={activeView}
        onViewChange={handleViewChange}
        categories={categories}
        tags={tags}
        onAddList={handleAddList}
        onDeleteList={handleDeleteList}
        taskCounts={taskCounts}
      />
      <div className="dashboard-main">
        {error && <div className="error-banner">{error}</div>}

        {/* Subscription Status Banner */}
        {subscriptionInfo && subscriptionInfo.hasActiveSubscription && (
          <div className="subscription-banner premium">
            <div className="subscription-content">
              <span className="subscription-icon">⭐</span>
              <div className="subscription-details">
                <strong>Premium Active</strong>
                <span className="subscription-info">
                  {subscriptionService.getDaysRemaining(subscriptionInfo.subscriptionEndDate)} days remaining
                  • Renews on {subscriptionService.formatDate(subscriptionInfo.subscriptionEndDate)}
                </span>
              </div>
            </div>
          </div>
        )}

        {subscriptionInfo && !subscriptionInfo.hasActiveSubscription && subscriptionInfo.subscriptionStatus === 'FREE' && subscriptionInfo.subscriptionEndDate && new Date(subscriptionInfo.subscriptionEndDate) < new Date() && (
          <div className="subscription-banner expired">
            <div className="subscription-content">
              <span className="subscription-icon">⚠️</span>
              <div className="subscription-details">
                <strong>Subscription Expired</strong>
                <span className="subscription-info">
                  Your premium subscription ended. You're now limited to 5 tasks.
                  <button
                    className="renew-btn"
                    onClick={() => setShowSubscriptionModal(true)}
                  >
                    Renew Now
                  </button>
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="dashboard-toolbar">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-controls">
            <label style={{ marginRight: '10px', fontWeight: '500' }}>Filter:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Tasks</option>
              <option value="PENDING">New</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="archived">Archived</option>
            </select>
          </div>
          <div className="sort-controls">
            <label style={{ marginRight: '10px', fontWeight: '500' }}>Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="priority">🎯 Priority</option>
              <option value="dueDate">📅 Due Date</option>
              <option value="title">🔤 Title</option>
              <option value="createdAt">🕒 Created Date</option>
            </select>
          </div>
        </div>
        {renderMainContent()}
      </div>
      {showTaskDetail && (
        <TaskDetailSidebar
          task={selectedTask}
          isOpen={showTaskDetail}
          onClose={() => {
            setShowTaskDetail(false);
            setSelectedTask(null);
            setNewTaskCategoryId(null);
          }}
          onSave={handleSaveTask}
          onDelete={handleDeleteTask}
          categories={categories}
          tags={tags}
          defaultCategoryId={newTaskCategoryId}
        />
      )}
      <AddCategoryModal
        isOpen={showAddListModal}
        onClose={() => setShowAddListModal(false)}
        onSave={handleSaveCategory}
      />
      <SubscriptionModal
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
        onSubscribe={handleSubscribe}
      />
    </div>
  );
}

export default Dashboard;
