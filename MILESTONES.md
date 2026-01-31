# Task Manager - תוכנית עבודה מפורטת

## הגדרות כלליות

### מבנה נתונים
```javascript
{
  id: string,           // ייחודי (crypto.randomUUID())
  text: string,         // טקסט המשימה
  completed: boolean,    // האם הושלמה
  createdAt: number     // timestamp
}
```

### LocalStorage
- **Key:** `"tasks_v1"`
- **Format:** JSON stringified array

### פילטרים
- `"all"` - כל המשימות
- `"active"` - רק משימות לא הושלמו (completed=false)
- `"completed"` - רק משימות שהושלמו (completed=true)

---

## ✅ אבן דרך 1 - הקמת פרויקט + שלד קומפוננטות

### מטרה
להקים פרויקט Vite + React 19 וליצור מבנה קומפוננטות נקי (6 קומפוננטות), בלי לוגיקה עדיין.

### קבצים ליצירה
1. `package.json` - תלויות: React 19, React-DOM 19, Vite
2. `vite.config.js` - קונפיגורציה בסיסית
3. `index.html` - נקודת כניסה
4. `.gitignore` - node_modules, dist, .DS_Store
5. `src/main.jsx` - נקודת כניסה, render של App
6. `src/App.jsx` - קומפוננטה ראשית עם state placeholder
7. `src/App.css` - עיצוב בסיסי
8. `src/index.css` - עיצוב גלובלי
9. `src/components/TaskInput.jsx` - input + button "Add" (UI בלבד)
10. `src/components/TaskList.jsx` - רשימת משימות (UI בלבד)
11. `src/components/TaskItem.jsx` - משימה בודדת (UI בלבד)
12. `src/components/FilterBar.jsx` - 3 כפתורי פילטר (UI בלבד)
13. `src/components/TaskCounter.jsx` - מונה משימות (UI בלבד)

### אחריות קומפוננטות
- **App.jsx** - מחזיק state ראשי (tasks, filter), מציג את כל הקומפוננטות
- **TaskInput.jsx** - אזור קלט עם input ו-button "Add"
- **TaskList.jsx** - מציג רשימת משימות
- **TaskItem.jsx** - מציג משימה בודדת (checkbox + text + delete button)
- **FilterBar.jsx** - כפתורי סינון: "All", "Active", "Completed"
- **TaskCounter.jsx** - מונה משימות פעילות

### בדיקות ידניות
- [x] הפרויקט נטען ללא שגיאות בקונסול
- [x] רואים כותרת "Task Manager"
- [x] רואים אזור קלט עם input ו-button "Add"
- [x] רואים אזור פילטרים עם 3 כפתורים
- [x] רואים אזור רשימה (אפילו אם ריק)
- [x] רואים מונה משימות (0 tasks remaining)
- [x] אין שגיאות או warnings בקונסול

### איך להריץ
```bash
npm install
npm run dev
```

---

## ✅ אבן דרך 2 - הוספת משימות (Create)

### מטרה
להוסיף משימות חדשות עם טקסט.

### שינויים נדרשים

#### `src/App.jsx`
- ✅ הוספת פונקציה `addTask(text: string)`
- ✅ העברת `addTask` ל-`TaskInput` כ-prop `onAddTask`

#### `src/components/TaskInput.jsx`
- ✅ הוספת state מקומי `inputValue`
- ✅ הוספת `useRef` לפוקוס
- ✅ הוספת `onChange` handler ל-input
- ✅ הוספת `onClick` handler לכפתור "Add"
- ✅ הוספת `onKeyDown` handler (Enter = Submit)
- ✅ מניעת הוספה של טקסט ריק/רווחים בלבד (`text.trim() === ''`)
- ✅ אחרי הוספה: ריקון השדה + `inputRef.current?.focus()`
- ✅ קריאה ל-`onAddTask` עם הטקסט

#### `src/components/TaskItem.jsx`
- ✅ עדכון להצגת `task.text` במקום טקסט סטטי

### לוגיקה
```javascript
const addTask = (text) => {
  if (!text.trim()) return; // מניעת הוספת ריק
  
  const newTask = {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
    createdAt: Date.now()
  };
  
  setTasks(prev => [newTask, ...prev]); // הוספה לראש הרשימה
};
```

### בדיקות ידניות
- [ ] הוספת משימה - נכנסת לרשימה
- [ ] ניסיון להוסיף ריק - לא נכנסת
- [ ] ריקון שדה אחרי add
- [ ] פוקוס חוזר ל-input אחרי הוספה
- [ ] המשימה החדשה נכנסת לראש הרשימה
- [ ] Enter key מוסיף משימה

---

## ✅ אבן דרך 3 - Toggle השלמה (Update: completed)

### מטרה
לסמן משימה כהושלמה/לא הושלמה.

### שינויים נדרשים

#### `src/App.jsx`
- ✅ הוספת פונקציה `toggleTask(id: string)`
- ✅ העברת `toggleTask` ל-`TaskList` כ-prop `onToggleTask`

#### `src/components/TaskList.jsx`
- ✅ העברת `onToggleTask` ל-`TaskItem`

#### `src/components/TaskItem.jsx`
- ✅ הוספת `onChange` handler ל-checkbox
- ✅ הוספת `checked={task.completed}` ל-checkbox
- ✅ קריאה ל-`onToggleTask(task.id)` כש-checkbox משתנה
- ✅ הוספת className `completed` למשימה שהושלמה

#### `src/App.css`
- ✅ עיצוב שונה למשימה שהושלמה:
  - קו חוצה על הטקסט (`text-decoration: line-through`)
  - opacity נמוך יותר (`opacity: 0.6`)

### לוגיקה
```javascript
const toggleTask = (id) => {
  setTasks(prev => 
    prev.map(task => 
      task.id === id 
        ? { ...task, completed: !task.completed }
        : task
    )
  );
};
```

### בדיקות ידניות
- [ ] סימון משימה כהושלמה - checkbox מסומן + עיצוב משתנה
- [ ] החזרה ללא הושלמה - checkbox לא מסומן + עיצוב רגיל
- [ ] ויזואלית רואים שינוי (קו חוצה + opacity)

---

## ✅ אבן דרך 4 - מחיקה (Delete) + שיפור עיצוב מודרני

### מטרה
למחוק משימה + שיפור העיצוב לעיצוב מודרני וחדשני.

### שינויים נדרשים

#### `src/App.jsx`
- ✅ הוספת פונקציה `deleteTask(id: string)`
- ✅ העברת `deleteTask` ל-`TaskList` כ-prop `onDeleteTask`

#### `src/components/TaskList.jsx`
- ✅ העברת `onDeleteTask` ל-`TaskItem`

#### `src/components/TaskItem.jsx`
- ✅ הוספת `onClick` handler לכפתור "Delete"
- ✅ קריאה ל-`onDeleteTask(task.id)`

#### `src/components/FilterBar.jsx`
- ✅ הוספת onClick handlers לכפתורי הפילטר
- ✅ הוספת className `active` לכפתור הנבחר
- ✅ העברת `onFilterChange` לכל כפתור

#### `src/components/TaskCounter.jsx`
- ✅ חישוב מספר משימות פעילות
- ✅ הצגה דינמית של המספר

#### `src/App.css` - שיפור עיצוב מודרני
- ✅ רקע גרדיאנט (purple gradient)
- ✅ כרטיס מרכזי עם backdrop-filter ו-shadow
- ✅ אנימציות fadeIn ו-slideIn
- ✅ עיצוב כפתורים מודרני עם גרדיאנטים
- ✅ אפקטי hover עם transform ו-shadow
- ✅ עיצוב checkbox מודרני
- ✅ צללים עדינים ו-rounded corners גדולים
- ✅ טיפוגרפיה משופרת עם gradient לכותרת
- ✅ עיצוב responsive למובייל

#### `src/index.css`
- ✅ רקע גרדיאנט מלא לדף
- ✅ שיפור typography

### לוגיקה
```javascript
const deleteTask = (id) => {
  setTasks(prev => prev.filter(task => task.id !== id));
};
```

### בדיקות ידניות
- [ ] מחיקת משימה אחת - נעלמת מהרשימה
- [ ] מחיקת כמה משימות - כולן נעלמות
- [ ] מחיקה לא שוברת את האחרות - שאר המשימות נשארות
- [ ] עיצוב מודרני וחדשני - רקע גרדיאנט, כרטיס מרכזי, אנימציות
- [ ] אפקטי hover עובדים על כל הכפתורים
- [ ] כפתור פילטר פעיל מסומן
- [ ] מונה משימות מציג את המספר הנכון

---

## ✅ אבן דרך 5 - עריכה (Edit text)

### מטרה
עריכת טקסט משימה קיימת.

### UX מומלץ (אופציה A)
- כפתור "Edit" → נכנס למצב עריכה
- מצב עריכה מציג: input + כפתור "Save" + כפתור "Cancel"
- Enter = Save, Esc = Cancel

### שינויים נדרשים

#### `src/App.jsx`
- ✅ הוספת פונקציה `editTask(id: string, newText: string)`
- ✅ העברת `editTask` ל-`TaskList` כ-prop `onEditTask`

#### `src/components/TaskList.jsx`
- ✅ העברת `onEditTask` ל-`TaskItem`

#### `src/components/TaskItem.jsx`
- ✅ הוספת state מקומי `isEditing` (boolean)
- ✅ הוספת state מקומי `editText` (string)
- ✅ הוספת `useRef` לפוקוס אוטומטי על input
- ✅ הוספת `useEffect` לפוקוס אוטומטי כשנכנסים למצב עריכה
- ✅ כפתור "Edit" → `setIsEditing(true)` + `setEditText(task.text)`
- ✅ מצב עריכה:
  - input עם `value={editText}` + `onChange`
  - כפתור "Save" → קריאה ל-`onEditTask` + `setIsEditing(false)`
  - כפתור "Cancel" → `setIsEditing(false)` + `setEditText(task.text)`
- ✅ `onKeyDown` handlers:
  - Enter → Save
  - Esc = Cancel
- ✅ מניעת שמירה של טקסט ריק (`editText.trim() === ''`)

#### `src/App.css`
- ✅ עיצוב למצב עריכה (`.task-item.editing`)
- ✅ עיצוב לכפתורי Edit, Save, Cancel
- ✅ עיצוב ל-input במצב עריכה

### לוגיקה
```javascript
const editTask = (id, newText) => {
  if (!newText.trim()) return; // מניעת שמירה של ריק
  
  setTasks(prev =>
    prev.map(task =>
      task.id === id
        ? { ...task, text: newText.trim() }
        : task
    )
  );
};
```

### בדיקות ידניות
- [ ] Edit → Save - הטקסט מתעדכן
- [ ] Edit → Cancel - הטקסט חוזר למקור
- [ ] Edit עם טקסט ריק → לא נשמר
- [ ] Enter = Save
- [ ] Esc = Cancel
- [ ] פוקוס אוטומטי על input במצב עריכה

---

## ✅ אבן דרך 6 - סינון + סימון פילטר פעיל

### מטרה
פילטרים: All / Active / Completed

### שינויים נדרשים

#### `src/App.jsx`
- ✅ state `filter` כבר קיים (מ-אבן דרך 1)
- ✅ העברת `filter` ו-`setFilter` ל-`FilterBar`
- ✅ העברת `filter` ל-`TaskList`

#### `src/components/FilterBar.jsx`
- ✅ קבלת props: `filter`, `onFilterChange`
- ✅ `onClick` handler לכל כפתור → `onFilterChange('all'/'active'/'completed')`
- ✅ עיצוב שונה לכפתור נבחר עם className `active`
- ✅ CSS: `.filter-bar button.active` עם גרדיאנט וצבע לבן

#### `src/components/TaskList.jsx`
- ✅ קבלת props: `tasks`, `filter`
- ✅ פילטור משימות לפי `filter`:
  ```javascript
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });
  ```
- ✅ הודעות מותאמות כאשר אין משימות מסוננות

### בדיקות ידניות
- [ ] All מציג הכל - כל המשימות מוצגות
- [ ] Active מציג רק completed=false - רק משימות פעילות
- [ ] Completed מציג רק completed=true - רק משימות שהושלמו
- [ ] רואים כפתור נבחר מודגש (active style)

---

## ✅ אבן דרך 7 - TaskCounter (מונה משימות פעילות)

### מטרה
להציג כמה משימות נשארו פעילות.

### שינויים נדרשים

#### `src/components/TaskCounter.jsx`
- ✅ חישוב מספר משימות פעילות:
  ```javascript
  const activeCount = tasks.filter(task => !task.completed).length;
  ```
- ✅ הצגה: `{activeCount} tasks remaining` או `{activeCount} task remaining` (singular)
- ✅ עיצוב מודרני עם גרדיאנט רקע

### בדיקות ידניות
- [ ] מוסיפים 3 משימות → מונה 3
- [ ] משלימים 1 → מונה 2
- [ ] מוחקים פעילה → יורד
- [ ] מוצג תמיד (לא תלוי פילטר)

---

## ✅ אבן דרך 8 - LocalStorage (Persist)

### מטרה
שמירה וטעינה בין רענונים.

### שינויים נדרשים

#### `src/App.jsx`
- ✅ יצירת פונקציה `loadTasksFromStorage()`:
  ```javascript
  const loadTasksFromStorage = () => {
    try {
      const stored = localStorage.getItem('tasks_v1');
      if (!stored) return [];
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error loading tasks:', error);
      return [];
    }
  };
  ```
- ✅ שימוש ב-`useState` עם initializer:
  ```javascript
  const [tasks, setTasks] = useState(() => loadTasksFromStorage());
  ```
- ✅ יצירת `useEffect` לשמירה:
  ```javascript
  useEffect(() => {
    localStorage.setItem('tasks_v1', JSON.stringify(tasks));
  }, [tasks]);
  ```
- ✅ הוספת import של `useEffect`

### בדיקות ידניות
- [ ] להוסיף משימות → רענון → נשמר
- [ ] למחוק → רענון → נשמר
- [ ] להשלים → רענון → נשמר
- [ ] לערוך → רענון → נשמר
- [ ] טיפול ב-JSON לא תקין → fallback לריק

---

## ✅ אבן דרך 9 - ניקיון + איכות קוד

### מטרה
לסדר קוד, שמות, ארגון.

### משימות
- ✅ בדיקה שאין warnings/errors בקונסול - אין שגיאות linting
- ✅ וידוא שכל הפונקציות בשם ברור:
  - `addTask` - מוסיף משימה חדשה
  - `toggleTask` - מסמן/מבטל סימון משימה
  - `deleteTask` - מוחק משימה
  - `editTask` - מעדכן טקסט משימה
  - `setFilter` - משנה פילטר
  - `loadTasksFromStorage` - טוען משימות מ-localStorage
- ✅ בדיקת immutability - כל עדכוני state משתמשים ב-spread operator:
  - `setTasks(prev => [newTask, ...prev])` - הוספה
  - `setTasks(prev => prev.map(...))` - עדכון
  - `setTasks(prev => prev.filter(...))` - מחיקה
- ✅ פורמט עקבי - רווחים, נקודה-פסיק, וכו' - הקוד בפורמט עקבי
- ✅ הסרת console.log מיותרים - יש רק `console.error` אחד לטיפול בשגיאות (זה בסדר)
- ✅ בדיקת prop types - לא נדרש (React 19, Functional Components)

### בדיקות ידניות
- [ ] אין warnings בקונסול
- [ ] אין errors בקונסול
- [ ] הקוד נקי ומסודר
- [ ] כל הפונקציות עובדות

---

## ✅ 🎁 בונוס 1 - Clear Completed

### מטרה
כפתור שמוחק בבת אחת כל המשימות שהושלמו.

### שינויים נדרשים

#### `src/App.jsx`
- ✅ הוספת פונקציה `clearCompleted()`:
  ```javascript
  const clearCompleted = () => {
    setTasks(prev => prev.filter(task => !task.completed));
  };
  ```
- ✅ העברת `clearCompleted` ו-`tasks` ל-`FilterBar`

#### `src/components/FilterBar.jsx`
- ✅ כפתור "Clear Completed"
- ✅ מופיע רק אם יש completed משימות:
  ```javascript
  const hasCompleted = tasks.some(task => task.completed);
  {hasCompleted && <button onClick={onClearCompleted}>Clear Completed</button>}
  ```

#### `src/App.css`
- ✅ עיצוב לכפתור Clear Completed עם גרדיאנט אדום
- ✅ מיקום מותאם (margin-right: auto)

### בדיקות ידניות
- [ ] כפתור מופיע רק אם יש completed משימות
- [ ] לחיצה מוחקת את כל המשימות שהושלמו
- [ ] משימות פעילות נשארות

---

## ✅ 🎁 בונוס 2 - בדיקות (Vitest + RTL)

### מטרה
בדיקות לשתי קומפוננטות לפחות.

### התקנה
- ✅ התקנת חבילות: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`

### קבצים ליצירה
- ✅ `vitest.config.js` - קונפיגורציה של Vitest
- ✅ `src/test/setup.js` - הגדרות לבדיקות
- ✅ `src/components/__tests__/TaskInput.test.jsx` - 5 בדיקות
- ✅ `src/components/__tests__/FilterBar.test.jsx` - 5 בדיקות
- ✅ עדכון `package.json` עם סקריפטים `test` ו-`test:ui`

### בדיקות מומלצות

#### TaskInput.test.jsx
- ✅ לא מוסיף משימה עם טקסט ריק
- ✅ מוסיף משימה עם טקסט תקין
- ✅ ריקון שדה אחרי הוספה
- ✅ מוסיף משימה עם Enter key
- ✅ לא מוסיף משימה עם רווחים בלבד

#### FilterBar.test.jsx
- ✅ משנה פילטר כשלוחצים על כפתור
- ✅ כפתור נבחר מסומן כ-active
- ✅ כפתור לא נבחר לא מסומן כ-active
- ✅ מציג כפתור Clear Completed רק אם יש completed משימות
- ✅ קורא ל-onClearCompleted כשלוחצים על Clear Completed

### הרצת בדיקות
```bash
npm test          # הרצת בדיקות
npm run test:ui   # הרצת בדיקות עם UI
```

---

## סיכום התקדמות

- ✅ אבן דרך 1 - הקמת פרויקט + שלד קומפוננטות
- ✅ אבן דרך 2 - הוספת משימות (Create)
- ✅ אבן דרך 3 - Toggle השלמה
- ✅ אבן דרך 4 - מחיקה
- ✅ אבן דרך 5 - עריכה
- ✅ אבן דרך 6 - סינון
- ✅ אבן דרך 7 - TaskCounter
- ✅ אבן דרך 8 - LocalStorage
- ✅ אבן דרך 9 - ניקיון קוד
- ✅ 🎁 בונוס 1 - Clear Completed
- ✅ 🎁 בונוס 2 - בדיקות

---

**הערות:**
- כל אבן דרך דורשת אישור לפני מעבר לבאה
- בדיקות ידניות חייבות להתבצע בסוף כל אבן דרך
- שמירה על immutability בכל עדכוני state
- שימוש ב-Functional Components בלבד
- ללא Redux/Zustand, ללא React Router

