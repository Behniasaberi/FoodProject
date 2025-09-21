import React from "react";

export default function PaperNote() {
  return (
    <div className="bg-white rounded-xl shadow-soft p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">پیپرنوت</h3>
        <a href="#" className="text-sm text-indigo-600 hover:underline">
          مشاهده پروژه ↗
        </a>
      </div>
      <div className="aspect-[3/1] rounded-lg bg-gradient-to-r from-fuchsia-500 via-indigo-500 to-cyan-500" />
    </div>
  );
}
