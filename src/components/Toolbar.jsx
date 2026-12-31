const filters = [
  ['all', 'الكل'],
  ['active', 'المتبقية'],
  ['done', 'المنجزة'],
];

// مكوّن بلا State: يستقبل القيم والدوال عبر Props
export default function Toolbar({ filter, onFilter, search, onSearch, doneCount, onClearDone }) {
  return (
    <div className="toolbar">
      <input value={search} onChange={(e) => onSearch(e.target.value)} placeholder="ابحث" aria-label="بحث" />
      <div className="row">
        {filters.map(([value, label]) => (
          <button key={value} aria-pressed={filter === value} onClick={() => onFilter(value)}>
            {label}
          </button>
        ))}
        <button onClick={onClearDone} disabled={doneCount === 0}>حذف المنجزة</button>
      </div>
    </div>
  );
}
