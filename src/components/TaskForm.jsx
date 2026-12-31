import { useState } from 'react';

const emptyDraft = { title: '', priority: 'normal' };

export default function TaskForm({ onAdd }) {
  // حالة محلية: لا يحتاجها أحد غير النموذج
  const [draft, setDraft] = useState(emptyDraft); // Object State
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) {
      setError('اكتب عنوان المهمة أولاً');
      return;
    }
    onAdd(title, draft.priority);
    setDraft(emptyDraft);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <input
          name="title"
          value={draft.title}
          onChange={handleChange}
          placeholder="مهمة جديدة"
          aria-label="عنوان المهمة"
        />
        <select name="priority" value={draft.priority} onChange={handleChange} aria-label="الأولوية">
          <option value="high">مهمة جداً</option>
          <option value="normal">عادية</option>
          <option value="low">لاحقاً</option>
        </select>
        <button type="submit" className="primary">إضافة</button>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
