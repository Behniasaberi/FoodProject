import React, { useMemo, useState } from "react";
import {
  FiChevronDown,
  FiChevronRight,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiPlus,
} from "react-icons/fi";

function TreeNode({
  node,
  depth,
  onToggle,
  onSelect,
  selectedId,
  onDragStart,
  onDrop,
  onDragOver,
}) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = !!node.expanded;
  const isSelected = selectedId === node.id;
  return (
    <li
      className={`group rounded-xl border border-gray-200/70 bg-white mb-2 ${
        isSelected ? "ring-2 ring-emerald-300 bg-emerald-50" : ""
      }`}
      draggable
      onDragStart={(e) => onDragStart(e, node)}
      onDrop={(e) => onDrop(e, node)}
      onDragOver={(e) => onDragOver(e)}
    >
      <div
        className="flex items-center justify-between px-3 py-3"
        onClick={() => onSelect(node)}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (hasChildren) onToggle(node);
            }}
            className="h-8 w-8 grid place-items-center rounded-md border border-gray-200/70 bg-white hover:bg-gray-50"
            aria-label={isExpanded ? "collapse" : "expand"}
          >
            {hasChildren ? (
              isExpanded ? (
                <FiChevronDown />
              ) : (
                <FiChevronRight />
              )
            ) : (
              <span className="opacity-50">•</span>
            )}
          </button>
          <span className="text-lg">{node.icon ?? "🍽️"}</span>
          <span className="font-semibold text-gray-800">{node.title}</span>
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <button className="p-2 hover:text-indigo-600" title="ویرایش">
            <FiEdit2 />
          </button>
          <button className="p-2 hover:text-rose-600" title="حذف">
            <FiTrash2 />
          </button>
          <button className="p-2 hover:text-gray-900" title="مشاهده">
            <FiEye />
          </button>
        </div>
      </div>
      {hasChildren && (
        <div
          className={`overflow-hidden transition-[max-height] duration-300 ease-out ${
            isExpanded ? "max-h-[800px]" : "max-h-0"
          }`}
        >
          <ul className="ms-10 mt-2 mb-3">
            {node.children.map((child) => (
              <TreeNode
                key={child.id}
                node={child}
                depth={depth + 1}
                onToggle={onToggle}
                onSelect={onSelect}
                selectedId={selectedId}
                onDragStart={onDragStart}
                onDrop={onDrop}
                onDragOver={onDragOver}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export default function Categories() {
  const initialData = useMemo(
    () => [
      {
        id: "cat-1",
        title: "پیش‌غذا",
        icon: "🍤",
        expanded: true,
        children: [
          { id: "cat-1-1", title: "سالاد", icon: "🥗" },
          { id: "cat-1-2", title: "سوپ", icon: "🍲" },
        ],
      },
      { id: "cat-2", title: "دسر", icon: "🍰", children: [] },
      {
        id: "cat-3",
        title: "غذای اصلی",
        icon: "🍛",
        children: [
          { id: "cat-3-1", title: "کباب", icon: "🥙" },
          { id: "cat-3-2", title: "پاستا", icon: "🍝" },
        ],
      },
      { id: "cat-4", title: "نوشیدنی", icon: "🥤", children: [] },
    ],
    []
  );

  const [tree, setTree] = useState(initialData);
  const [selected, setSelected] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [dragNode, setDragNode] = useState(null);

  const toggleNode = (node) => {
    const toggle = (list) =>
      list.map((n) =>
        n.id === node.id
          ? { ...n, expanded: !n.expanded }
          : { ...n, children: n.children ? toggle(n.children) : n.children }
      );
    setTree((prev) => toggle(prev));
  };

  const onDragStart = (e, node) => {
    setDragNode(node);
    e.dataTransfer.effectAllowed = "move";
  };
  const onDragOver = (e) => {
    e.preventDefault();
  };
  const onDrop = (e, target) => {
    e.preventDefault();
    if (!dragNode || dragNode.id === target.id) return;
    // remove dragNode from tree and insert as sibling after target
    const removeNode = (list) => {
      for (let i = 0; i < list.length; i++) {
        if (list[i].id === dragNode.id) return list.splice(i, 1)[0];
        if (list[i].children) {
          const res = removeNode(list[i].children);
          if (res) return res;
        }
      }
      return null;
    };
    const newTree = JSON.parse(JSON.stringify(tree));
    const moved = removeNode(newTree);
    if (!moved) return;
    const insertAfter = (list) => {
      for (let i = 0; i < list.length; i++) {
        if (list[i].id === target.id) {
          list.splice(i + 1, 0, moved);
          return true;
        }
        if (list[i].children && insertAfter(list[i].children)) return true;
      }
      return false;
    };
    insertAfter(newTree);
    setTree(newTree);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-extrabold">مدیریت دسته‌بندی منو</h1>
        <div className="mt-3 flex items-center justify-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 text-white px-4 py-2 shadow hover:bg-emerald-700">
            <FiPlus /> دسته جدید
          </button>
          <div className="relative">
            <button
              className="rounded-xl border px-3 py-2 bg-white hover:bg-gray-50"
              onClick={() => setFilterOpen((v) => !v)}
            >
              فیلتر
            </button>
            <div
              className={`absolute right-0 mt-2 w-64 rounded-xl border bg-white shadow transition-all duration-200 overflow-hidden ${
                filterOpen
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95 pointer-events-none"
              }`}
            >
              <div className="p-3 text-sm">
                <input
                  className="w-full rounded-lg border px-3 py-2"
                  placeholder="جستجو دسته‌ها..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <ul>
        {tree.map((n) => (
          <TreeNode
            key={n.id}
            node={n}
            depth={0}
            onToggle={toggleNode}
            onSelect={(node) => setSelected(node.id)}
            selectedId={selected}
            onDragStart={onDragStart}
            onDrop={onDrop}
            onDragOver={onDragOver}
          />
        ))}
      </ul>

      {/* Details panel */}
      <div
        className={`mt-4 overflow-hidden transition-[max-height] duration-300 ${
          selected ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="rounded-2xl border border-gray-200/70 bg-white p-4">
          {selected ? (
            <>
              <h3 className="text-lg font-bold mb-2">جزئیات دسته</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="text-sm">
                  عنوان
                  <input
                    className="mt-1 w-full rounded-lg border px-3 py-2"
                    defaultValue={tree.find((x) => x.id === selected)?.title}
                  />
                </label>
                <label className="text-sm">
                  آیکن
                  <input
                    className="mt-1 w-full rounded-lg border px-3 py-2"
                    defaultValue={tree.find((x) => x.id === selected)?.icon}
                  />
                </label>
              </div>
              <div className="mt-3 flex gap-2">
                <button className="px-4 py-2 rounded-xl bg-violet-600 text-white">
                  ذخیره
                </button>
                <button className="px-4 py-2 rounded-xl border">انصراف</button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
