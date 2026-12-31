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


</div>
