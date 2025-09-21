import React, { useMemo, useState } from "react";

const initialColumns = [
  {
    id: "todo",
    title: "برای انجام",
    cards: [
      { id: "c1", title: "طراحی وایرفریم صفحه گزارش" },
      { id: "c2", title: "مرور نیازمندی‌های اسپرینت" },
    ],
  },
  {
    id: "doing",
    title: "در حال انجام",
    cards: [{ id: "c3", title: "پیاده‌سازی کارت فروش" }],
  },
  {
    id: "done",
    title: "انجام‌شده",
    cards: [{ id: "c4", title: "ستاپ پروژه و تنظیمات اولیه" }],
  },
];

export default function Kanban() {
  const [columns, setColumns] = useState(initialColumns);
  const [dragInfo, setDragInfo] = useState(null);
  const [newTask, setNewTask] = useState({
    title: "",
    priority: "متوسط",
    deadline: "",
    column: "todo",
    estimateHours: "",
  });

  const onDragStart = (e, fromColId, cardId) => {
    setDragInfo({ fromColId, cardId });
    e.dataTransfer.effectAllowed = "move";
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const onDrop = (e, toColId) => {
    e.preventDefault();
    if (!dragInfo) return;
    const { fromColId, cardId } = dragInfo;
    if (fromColId === toColId) return;

    setColumns((prev) => {
      const next = prev.map((c) => ({ ...c, cards: [...c.cards] }));
      const fromCol = next.find((c) => c.id === fromColId);
      const toCol = next.find((c) => c.id === toColId);
      const idx = fromCol.cards.findIndex((c) => c.id === cardId);
      if (idx === -1) return prev;
      const [moved] = fromCol.cards.splice(idx, 1);
      toCol.cards.unshift(moved);
      return next;
    });
    setDragInfo(null);
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    const cardId = `c${Date.now()}`;
    const card = {
      id: cardId,
      title: newTask.title.trim(),
      priority: newTask.priority,
      deadline: newTask.deadline || null,
      estimateHours:
        newTask.estimateHours !== "" && !isNaN(Number(newTask.estimateHours))
          ? Number(newTask.estimateHours)
          : null,
    };
    setColumns((prev) =>
      prev.map((c) =>
        c.id === newTask.column ? { ...c, cards: [card, ...c.cards] } : c
      )
    );
    setNewTask({
      title: "",
      priority: "متوسط",
      deadline: "",
      column: "todo",
      estimateHours: "",
    });
  };

  const updateCard = (colId, cardId, updates) => {
    setColumns((prev) =>
      prev.map((c) => {
        if (c.id !== colId) return c;
        return {
          ...c,
          cards: c.cards.map((card) =>
            card.id === cardId ? { ...card, ...updates } : card
          ),
        };
      })
    );
  };

  const deleteCard = (colId, cardId) => {
    setColumns((prev) =>
      prev.map((c) =>
        c.id === colId
          ? { ...c, cards: c.cards.filter((x) => x.id !== cardId) }
          : c
      )
    );
  };

  const priorityStyles = useMemo(
    () => ({
      فوری: "bg-red-500 text-white",
      بالا: "bg-orange-500 text-white",
      متوسط: "bg-purple-600 text-white",
      کم: "bg-green-600 text-white",
    }),
    []
  );

  const hoursLeft = (deadline) => {
    if (!deadline) return null;
    const end = new Date(deadline).getTime();
    const diffMs = end - Date.now();
    const hours = Math.ceil(diffMs / (1000 * 60 * 60));
    return hours;
  };

  return (
    <div className="mt-6">
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">تابلوی کانبان تیم</h2>
        </div>
        <form
          onSubmit={addTask}
          className="mt-3 grid grid-cols-1 md:grid-cols-6 gap-2"
        >
          <input
            type="text"
            value={newTask.title}
            onChange={(e) =>
              setNewTask((s) => ({ ...s, title: e.target.value }))
            }
            className="md:col-span-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="عنوان کار جدید..."
          />
          <select
            value={newTask.priority}
            onChange={(e) =>
              setNewTask((s) => ({ ...s, priority: e.target.value }))
            }
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="فوری">فوری</option>
            <option value="بالا">بالا</option>
            <option value="متوسط">متوسط</option>
            <option value="کم">کم</option>
          </select>
          <input
            type="number"
            min="0"
            step="0.5"
            value={newTask.estimateHours}
            onChange={(e) =>
              setNewTask((s) => ({ ...s, estimateHours: e.target.value }))
            }
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="تخمین (ساعت)"
          />
          <input
            type="datetime-local"
            value={newTask.deadline}
            onChange={(e) =>
              setNewTask((s) => ({ ...s, deadline: e.target.value }))
            }
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={newTask.column}
            onChange={(e) =>
              setNewTask((s) => ({ ...s, column: e.target.value }))
            }
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="todo">برای انجام</option>
            <option value="doing">در حال انجام</option>
            <option value="done">انجام‌شده</option>
          </select>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 transition"
          >
            افزودن کار
          </button>
        </form>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((col) => (
          <section
            key={col.id}
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, col.id)}
            className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 min-h-[260px] shadow-sm"
            aria-label={col.title}
          >
            <header className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                {col.title}
              </h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                {col.cards.length}
              </span>
            </header>
            <div className="space-y-2">
              {col.cards.map((card) => (
                <article
                  key={card.id}
                  draggable
                  onDragStart={(e) => onDragStart(e, col.id, card.id)}
                  className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/40 p-3 text-sm text-gray-800 dark:text-gray-200 cursor-grab active:cursor-grabbing select-none shadow-xs"
                >
                  <CardContent
                    card={card}
                    colId={col.id}
                    priorityStyles={priorityStyles}
                    hoursLeft={hoursLeft}
                    onUpdate={updateCard}
                    onDelete={deleteCard}
                  />
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function CardContent({
  card,
  colId,
  priorityStyles,
  hoursLeft,
  onUpdate,
  onDelete,
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({
    title: card.title || "",
    priority: card.priority || "متوسط",
    deadline: card.deadline || "",
    estimateHours:
      typeof card.estimateHours === "number" ? String(card.estimateHours) : "",
  });

  const save = () => {
    if (!draft.title.trim()) return;
    const estimateParsed =
      draft.estimateHours !== "" && !isNaN(Number(draft.estimateHours))
        ? Number(draft.estimateHours)
        : null;
    onUpdate(colId, card.id, {
      title: draft.title.trim(),
      priority: draft.priority,
      deadline: draft.deadline || null,
      estimateHours: estimateParsed,
    });
    setEditing(false);
  };

  const remain = hoursLeft(draft.deadline || card.deadline);

  if (editing) {
    return (
      <div className="space-y-2">
        <input
          type="text"
          value={draft.title}
          onChange={(e) => setDraft((s) => ({ ...s, title: e.target.value }))}
          className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <div className="grid grid-cols-3 gap-2">
          <select
            value={draft.priority}
            onChange={(e) =>
              setDraft((s) => ({ ...s, priority: e.target.value }))
            }
            className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="فوری">فوری</option>
            <option value="بالا">بالا</option>
            <option value="متوسط">متوسط</option>
            <option value="کم">کم</option>
          </select>
          <input
            type="number"
            min="0"
            step="0.5"
            value={draft.estimateHours}
            onChange={(e) =>
              setDraft((s) => ({ ...s, estimateHours: e.target.value }))
            }
            className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="تخمین (ساعت)"
          />
          <input
            type="datetime-local"
            value={draft.deadline}
            onChange={(e) =>
              setDraft((s) => ({ ...s, deadline: e.target.value }))
            }
            className="col-span-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={save}
            className="px-3 py-1 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs"
          >
            ذخیره
          </button>
          <button
            onClick={() => setEditing(false)}
            className="px-3 py-1 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs"
          >
            انصراف
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="font-medium">{card.title}</h4>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full ${
            priorityStyles[card.priority || "متوسط"] ||
            "bg-gray-200 text-gray-800"
          }`}
        >
          {card.priority || "متوسط"}
        </span>
      </div>
      {card.deadline && (
        <div className="text-xs text-gray-600 dark:text-gray-300">
          ددلاین: {new Date(card.deadline).toLocaleString("fa-IR")}{" "}
          {typeof remain === "number" && (
            <span
              className={`ms-1 ${
                remain <= 0
                  ? "text-red-500"
                  : remain <= 6
                  ? "text-orange-500"
                  : "text-green-600"
              }`}
            >
              {remain <= 0 ? "گذشته" : `${remain} ساعت باقی‌مانده`}
            </span>
          )}
        </div>
      )}
      {typeof card.estimateHours === "number" && (
        <div className="text-xs text-gray-600 dark:text-gray-300">
          تخمین: {card.estimateHours} ساعت
        </div>
      )}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setEditing(true)}
          className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-700 text-xs"
        >
          ویرایش
        </button>
        <button
          onClick={() => onDelete(colId, card.id)}
          className="px-2.5 py-1 rounded-md bg-rose-600 text-white text-xs"
        >
          حذف
        </button>
      </div>
    </div>
  );
}
