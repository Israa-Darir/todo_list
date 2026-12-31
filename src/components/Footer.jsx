const credits = [
  ['صاحبة الموقع', 'إسراء ضرير'],
  ['بإشراف', 'م. بلال شما'],
  ['سنة الإطلاق', '2026'],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <h2>دفتر المهام</h2>
          <p>منصة لتنظيم المهام، صُمّمت بعناية لتجمع بين البساطة والإتقان.</p>
        </div>
        <dl>
          {credits.map(([role, name]) => (
            <div key={role}>
              <dt>{role}</dt>
              <dd>{name}</dd>
            </div>
          ))}
        </dl>
        <small>© 2026 دفتر المهام. جميع الحقوق محفوظة لإسراء ضرير.</small>
      </div>
    </footer>
  );
}
