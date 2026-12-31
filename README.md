<div dir="rtl">

# دفتر المهام: Todo List بالـ State

## التشغيل
يحتاج Node.js (إصدار 18 أو أحدث):

    npm install
    npm run dev

ثم افتح الرابط الذي يظهر في الـ Terminal.

## هيكل المكونات

    App            الحالة المشتركة ودوال التحديث
    ├── Stats      يعرض التقدم (بلا State)
    ├── TaskForm   State محلية: draft, error
    ├── Toolbar    بلا State (Props فقط)
    ├── TaskItem   State محلية: isEditing, text, isHovered
    └── StatePanel يعرض حالة App مباشرة

البيانات تنزل من الأب عبر Props، والأحداث تصعد إليه عبر دوال (onAdd, onUpdate, onDelete).

## خريطة الـ State
| الحالة | النوع | المكان |
|---|---|---|
| tasks | Array of Objects | App |
| filter, search | String | App |
| deleted | null أو Object | App |
| isDark, showState | Boolean | App |
| draft | Object | TaskForm |
| error, text | String | TaskForm, TaskItem |
| isEditing, isHovered | Boolean | TaskItem |

## ربط المشروع بالدروس
- **إضافة / تعديل / حذف:** Spread و map و filter.
- **Functional Updates:** `setTasks(prev => ...)`.
- **قيم مشتقة:** doneCount و visibleTasks و percent ليست State.
- **Controlled Inputs:** كل الحقول.
- **الأحداث:** onSubmit مع preventDefault، و stopPropagation، و onMouseEnter/Leave، و onKeyDown.

## أسئلة قد يسألها الأستاذ
- **لماذا tasks في App؟** لأن Stats والقائمة والأزرار كلها تحتاجها.
- **لماذا draft داخل TaskForm؟** لا يحتاجه غيره.
- **لماذا لا نخزّن القائمة المفلترة؟** حتى لا تتعارض نسختان من نفس البيانات.
- **لماذا key={task.id} وليس index؟** لأن الحذف يغيّر الترتيب فتختلط حالة المهام.

## التوسع (خارج الدروس الثلاثة)
- **الحفظ:** localStorage مع useEffect (حالياً تضيع المهام عند تحديث الصفحة).
- **useReducer:** عندما تكثر عمليات المهام، تُجمع في دالة واحدة:

```js
function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'delete': return tasks.filter(t => t.id !== action.id);
    case 'clearDone': return tasks.filter(t => !t.done);
    default: return tasks;
  }
}
// const [tasks, dispatch] = useReducer(tasksReducer, []);
// dispatch({ type: 'delete', id });
```

</div>
