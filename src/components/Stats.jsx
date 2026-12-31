export default function Stats({ total, done }) {
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <section>
      <p>أنجزت {done} من {total} ({percent}%)</p>
      <div className="bar">
        <div style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}
