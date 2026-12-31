import { useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import Toolbar from './components/Toolbar.jsx';
import TaskItem from './components/TaskItem.jsx';
import Stats from './components/Stats.jsx';
import StatePanel from './components/StatePanel.jsx';
import Footer from './components/Footer.jsx';

const firstTasks = [
  { id: 1, title: 'مراجعة درس useState', priority: 'high', done: false },
  { id: 2, title: 'حل تحدي العدّاد', priority: 'normal', done: true },
];

export default function App() {
  // الحالة المشتركة: تعيش هنا لأن أكثر من مكوّن يحتاجها
  const [tasks, setTasks] = useState(firstTasks);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [deleted, setDeleted] = useState(null); // للتراجع عن الحذف
  const [isDark, setIsDark] = useState(false);
  const [showState, setShowState] = useState(false);

  // كل تحديث ينتج نسخة جديدة، ولا نعدّل القديمة أبداً
  const addTask = (title, priority) =>
    setTasks((prev) => [...prev, { id: Date.now(), title, priority, done: false }]);

  const updateTask = (id, changes) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));

  const deleteTask = (id) => {
    const index = tasks.findIndex((t) => t.id === id);
    setDeleted({ task: tasks[index], index });
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const undoDelete = () => {
    setTasks((prev) => [
      ...prev.slice(0, deleted.index),
      deleted.task,
      ...prev.slice(deleted.index),
    ]);
    setDeleted(null);
  };

  const clearDone = () => setTasks((prev) => prev.filter((t) => !t.done));

  // قيم مشتقة: نحسبها أثناء العرض ولا نخزّنها في State
  const doneCount = tasks.filter((t) => t.done).length;
  const visibleTasks = tasks
    .filter((t) => filter === 'all' || (filter === 'done') === t.done)
    .filter((t) => t.title.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <div className={isDark ? 'page dark' : 'page'}>
      <header className="cover">
        <div className="wrap">
          <nav>
            <span className="brand">دفتر المهام</span>
            <button onClick={() => setIsDark((prev) => !prev)}>
              {isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
            </button>
          </nav>
          <h1> صِدقُ الهمّة.. خُلودُ الأثر</h1>
          <p>كلُّ خطوةٍ صادقةِ العزم تترك في الواقع بصمة</p>
        </div>
      </header>

      <main className="notebook wrap">
        <Stats total={tasks.length} done={doneCount} />
        <TaskForm onAdd={addTask} />
        <Toolbar
          filter={filter}
          onFilter={setFilter}
          search={search}
          onSearch={setSearch}
          doneCount={doneCount}
          onClearDone={clearDone}
        />

        {visibleTasks.length === 0 ? (
          <p className="empty">لا توجد مهام هنا. أضف مهمة أو غيّر الفلتر.</p>
        ) : (
          <ul>
            {visibleTasks.map((task) => (
              <TaskItem key={task.id} task={task} onUpdate={updateTask} onDelete={deleteTask} />
            ))}
          </ul>
        )}

        {deleted && (
          <p className="undo">
            حُذفت «{deleted.task.title}» <button onClick={undoDelete}>تراجع</button>
          </p>
        )}

        <button onClick={() => setShowState((prev) => !prev)}>
          {showState ? 'إخفاء الـ State' : 'إظهار الـ State الحيّة'}
        </button>
        {showState && <StatePanel state={{ tasks, filter, search, deleted, isDark, showState }} />}
      </main>

      <Footer />
    </div>
  );
}
