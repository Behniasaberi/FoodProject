import React from "react";

export default function HeroWelcome() {
  return (
    <div className="bg-gradient-to-br from-indigo-500 via-indigo-400 to-indigo-600 dark:from-indigo-600 dark:via-indigo-500 dark:to-indigo-700 rounded-2xl p-6 text-white shadow-md">
      <div className="flex items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-2">
            {" "}
            خوش آمدید
          </h3>
          <p className="text-indigo-100 mb-4">
            اینجا اتفاقات امروز داشبورد شما را می‌بینید
          </p>
          <button className="px-4 py-2 rounded-lg bg-white/90 text-indigo-700 font-semibold hover:bg-white transition">
            چه خبر تازه؟
          </button>
        </div>
        <div className="hidden sm:block opacity-90">
          <div className="w-28 h-28 rounded-full bg-white/20 backdrop-blur" />
        </div>
      </div>
    </div>
  );
}
