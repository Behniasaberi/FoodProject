import React from "react";
import { FiStar } from "react-icons/fi";

function Stars({ rating = 0 }) {
  const full = Math.round(rating);
  return (
    <div className="flex gap-1 text-yellow-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <FiStar key={i} className={i < full ? "fill-yellow-500" : "opacity-40"} />
      ))}
    </div>
  );
}

export default function PopularFoods({ foods = [] }) {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4">غذاهای محبوب</h2>
      <ul className="divide-y divide-gray-200">
        {foods.map((food, index) => (
          <li key={index} className="py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {food.image ? (
                <img src={food.image} alt={food.name} className="w-10 h-10 rounded object-cover" />
              ) : (
                <div className="w-10 h-10 rounded bg-gray-200" />
              )}
              <span className="font-medium text-gray-800">{food.name}</span>
            </div>
            <Stars rating={food.rating} />
          </li>
        ))}
      </ul>
    </div>
  );
}
