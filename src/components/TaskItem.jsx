import { useState } from 'react';

export default function TaskItem({ task, onUpdate, onDelete }) {
  // لكل مهمة حالتها الخاصة والمستقلة
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.title);
  const [isHovered, setIsHovered] = useState(false);

  const toggle = () => onUpdate(task.id, { done: !task.done });

  const startEdit = (event) => {
    event.stopPropagation();
    setText(task.title);
    setIsEditing(true);
  };

  const save = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    onUpdate(task.id, { title: text.trim() });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li>
        <form className="row" onSubmit={save}>
          <input
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setIsEditing(false)}
            aria-label="تعديل العنوان"
          />
          <button type="submit">حفظ</button>
          <button type="button" onClick={() => setIsEditing(false)}>إلغاء</button>
        </form>
      </li>
    );
  }

  return (
    <li
      className={`${task.priority} ${task.done ? 'done' : ''} ${isHovered ? 'hover' : ''}`}
      onClick={toggle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <input
        type="checkbox"
        checked={task.done}
        onClick={(e) => e.stopPropagation()}
        onChange={toggle}
        aria-label={task.title}
      />
      <span>{task.title}</span>
      <button onClick={startEdit}>تعديل</button>
      <button
        onClick={(e) => {
          e.stopPropagation(); // حتى لا يصل الضغط إلى li فيبدّل الإنجاز
          onDelete(task.id);
        }}
      >
        حذف
      </button>
    </li>
  );
}
