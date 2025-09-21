import React, { useState, useMemo } from "react";

export default function Cashier() {
  const categories = useMemo(
    () => [
      { id: "بار گرم", label: "بار گرم", icon: "🔥" },
      { id: "بار سرد", label: "بار سرد", icon: "🧊" },
      { id: "برگر", label: "برگر", icon: "🍔" },
      { id: "پیتزا", label: "پیتزا", icon: "🍕" },
      { id: "اسنک", label: "اسنک", icon: "🍟" },
    ],
    []
  );
  const [activeCategory, setActiveCategory] = useState("برگر");
  const [showFilters, setShowFilters] = useState(false);
  const [sortKey, setSortKey] = useState(null); // 'popular' | 'bestseller' | 'cheap' | 'expensive'
  const [cartItems, setCartItems] = useState([]); // {id, name, price, qty}
  const [discount, setDiscount] = useState(0); // مبلغ تخفیف (تومان)
  const [discountCode, setDiscountCode] = useState("");
  const sidebarVisible = cartItems.length > 0;

  const allProducts = useMemo(
    () => [
      {
        id: "burger",
        name: "برگر",
        recipe: "گوشت گریل، نان کنجدی، کاهو، گوجه، سس مخصوص",
        price: 180000,
        image: "/vite.svg",
        categories: ["برگر"],
        popularity: 78,
        salesCount: 320,
      },
      {
        id: "charcoal-burger",
        name: "برگر ذغالی",
        recipe: "گوشت ذغالی، پنیر گودا، کاهو، خیارشور",
        price: 195000,
        image: "/vite.svg",
        categories: ["برگر", "بار گرم"],
        popularity: 86,
        salesCount: 410,
      },
      {
        id: "double-burger",
        name: "دوبل برگر",
        recipe: "دو لایه گوشت، پنیر دوبل، سس مخصوص",
        price: 235000,
        image: "/vite.svg",
        categories: ["برگر"],
        popularity: 91,
        salesCount: 380,
      },
      {
        id: "cheese-burger",
        name: "چیز برگر",
        recipe: "گوشت گریل، پنیر چدار، پیاز کاراملی",
        price: 205000,
        image: "/vite.svg",
        categories: ["برگر"],
        popularity: 83,
        salesCount: 275,
      },
      {
        id: "doner",
        name: "کباب ترکی",
        recipe: "گوشت دنر، نان مخصوص، سالاد کلم، سس سیر",
        price: 165000,
        image: "/vite.svg",
        categories: ["بار گرم", "اسنک"],
        popularity: 72,
        salesCount: 210,
      },
      {
        id: "nuggets",
        name: "ناگت مرغ",
        recipe: "ناگت سوخاری، دیپ عسل خردل",
        price: 145000,
        image: "/vite.svg",
        categories: ["اسنک"],
        popularity: 69,
        salesCount: 180,
      },
      {
        id: "balbaaki",
        name: "بلبعکی",
        recipe: "گوشت مزه‌دار، جعفری، پیاز، نان لبنانی",
        price: 175000,
        image: "/vite.svg",
        categories: ["بار گرم", "اسنک"],
        popularity: 65,
        salesCount: 160,
      },
      {
        id: "lebanese",
        name: "لبنانی",
        recipe: "فیله مرغ مزه‌دار، سبزیجات گریل، سس تاهینی",
        price: 185000,
        image: "/vite.svg",
        categories: ["بار گرم", "اسنک"],
        popularity: 74,
        salesCount: 240,
      },
    ],
    []
  );

  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => p.categories.includes(activeCategory));
  }, [allProducts, activeCategory]);

  const displayedProducts = useMemo(() => {
    const arr = [...filteredProducts];
    switch (sortKey) {
      case "popular":
        arr.sort((a, b) => b.popularity - a.popularity);
        break;
      case "bestseller":
        arr.sort((a, b) => b.salesCount - a.salesCount);
        break;
      case "cheap":
        arr.sort((a, b) => a.price - b.price);
        break;
      case "expensive":
        arr.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    return arr;
  }, [filteredProducts, sortKey]);

  const handleAddToBill = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((it) => it.id === product.id);
      if (existing) {
        return prev.map((it) =>
          it.id === product.id ? { ...it, qty: it.qty + 1 } : it
        );
      }
      return [
        ...prev,
        { id: product.id, name: product.name, price: product.price, qty: 1 },
      ];
    });
  };

  const incrementQty = (id) =>
    setCartItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it))
    );
  const decrementQty = (id) =>
    setCartItems((prev) =>
      prev
        .map((it) =>
          it.id === id ? { ...it, qty: Math.max(0, it.qty - 1) } : it
        )
        .filter((it) => it.qty > 0)
    );
  const removeItem = (id) =>
    setCartItems((prev) => prev.filter((it) => it.id !== id));

  const subtotal = useMemo(
    () => cartItems.reduce((sum, it) => sum + it.price * it.qty, 0),
    [cartItems]
  );
  const discountAmount = useMemo(
    () => Math.min(discount || 0, subtotal),
    [discount, subtotal]
  );
  const total = useMemo(
    () => subtotal - discountAmount,
    [subtotal, discountAmount]
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold mb-2">مدیریت صندوق</h1>
        <p className="text-sm text-gray-500">صندوق / مدیریت</p>
      </div>

      {/* Top categories bar with search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200/70 p-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {categories.map((c) => {
              const isActive = activeCategory === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCategory(c.id)}
                  className={`shrink-0 w-24 h-20 rounded-2xl border grid place-items-center text-sm transition shadow-sm
                    ${
                      isActive
                        ? "bg-amber-100/80 border-amber-300 ring-2 ring-amber-300 text-amber-900"
                        : "bg-white text-gray-700 border-gray-200/70 hover:bg-gray-50"
                    }`}
                  title={`مشاهده ${c.label}`}
                >
                  <span className="text-2xl mb-1">{c.icon}</span>
                  <span className="font-bold">{c.label}</span>
                </button>
              );
            })}
          </div>
          <div className="ms-auto w-64 hidden sm:block">
            <div className="relative">
              <input
                type="text"
                placeholder="جستجو برای غذا، نوشیدنی و ..."
                className="w-full rounded-lg border bg-white border-gray-200/70 ps-10 pe-3 py-2 text-sm"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main content with right order panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Products section (left) */}
        <section className="lg:col-span-3">
          {/* Products header with inline filter dropdown */}
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold">محصولات {activeCategory}</h2>
            <div className="relative z-40">
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                className="px-3 py-1.5 rounded-md text-sm border bg-white border-gray-200/70 hover:bg-gray-50"
                aria-expanded={showFilters}
              >
                مرتب‌سازی
              </button>
              <div
                className={`absolute left-0 mt-2 w-56 origin-top-left rounded-xl border border-gray-200/70 bg-white shadow-lg overflow-hidden transform-gpu transition-all duration-200 ease-out z-50
                ${
                  showFilters
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-95 pointer-events-none"
                }`}
              >
                <div className="p-2">
                  <h3 className="px-2 py-1 text-xs font-bold text-gray-500">
                    مرتب‌سازی
                  </h3>
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setSortKey("popular")}
                      className={`w-full text-right px-3 py-2 rounded-md text-sm border transition ${
                        sortKey === "popular"
                          ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                          : "bg-gray-50 text-gray-700 border-gray-200/70 hover:bg-gray-100"
                      }`}
                    >
                      محبوب‌ترین
                    </button>
                    <button
                      type="button"
                      onClick={() => setSortKey("bestseller")}
                      className={`w-full text-right px-3 py-2 rounded-md text-sm border transition ${
                        sortKey === "bestseller"
                          ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                          : "bg-gray-50 text-gray-700 border-gray-200/70 hover:bg-gray-100"
                      }`}
                    >
                      پرفروش‌ترین
                    </button>
                    <button
                      type="button"
                      onClick={() => setSortKey("cheap")}
                      className={`w-full text-right px-3 py-2 rounded-md text-sm border transition ${
                        sortKey === "cheap"
                          ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                          : "bg-gray-50 text-gray-700 border-gray-200/70 hover:bg-gray-100"
                      }`}
                    >
                      ارزان‌ترین
                    </button>
                    <button
                      type="button"
                      onClick={() => setSortKey("expensive")}
                      className={`w-full text-right px-3 py-2 rounded-md text-sm border transition ${
                        sortKey === "expensive"
                          ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                          : "bg-gray-50 text-gray-700 border-gray-200/70 hover:bg-gray-100"
                      }`}
                    >
                      گران‌ترین
                    </button>
                    {sortKey && (
                      <button
                        type="button"
                        onClick={() => setSortKey(null)}
                        className="w-full text-right px-3 py-2 rounded-md text-sm border bg-white border-gray-200/70 hover:bg-gray-50 text-gray-700"
                      >
                        پاک کردن مرتب‌سازی
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {displayedProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-300/70 p-6 text-center text-sm text-gray-500">
              محصولی برای «{activeCategory}» یافت نشد.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {displayedProducts.map((p) => (
                <div
                  key={p.id}
                  className="relative rounded-xl overflow-hidden border border-gray-200/70 bg-white shadow-sm"
                >
                  {/* Add button top-left */}
                  <button
                    type="button"
                    onClick={() => handleAddToBill(p)}
                    className="absolute top-2 left-2 h-9 w-9 rounded-lg bg-emerald-600 text-white grid place-items-center shadow hover:bg-emerald-700 active:scale-[.98] transition"
                    title="افزودن به صورت‌حساب"
                  >
                    +
                  </button>

                  {/* Image */}
                  <div className="aspect-[4/3] bg-gray-50 grid place-items-center">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-14 w-14 opacity-80"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-bold truncate">{p.name}</p>
                        <p
                          className="text-xs text-gray-500 line-clamp-2"
                          title={p.recipe}
                        >
                          {p.recipe}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-extrabold text-amber-600">
                          {p.price.toLocaleString("fa-IR")} تومان
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Order panel (right) */}
        <aside className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200/70 p-4 sticky top-0">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">Order Menu</h3>
              {cartItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCartItems([])}
                  className="text-xs text-rose-600 hover:text-rose-700"
                >
                  پاک کردن
                </button>
              )}
            </div>
            <div className="mt-3 space-y-2 max-h-80 overflow-auto pe-1">
              {cartItems.length === 0 ? (
                <p className="text-sm text-gray-500">آیتمی اضافه نشده است.</p>
              ) : (
                cartItems.map((it) => (
                  <div
                    key={it.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-gray-200/70 p-2"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm truncate">{it.name}</p>
                      <p className="text-xs text-gray-500">x{it.qty}</p>
                    </div>
                    <div className="text-sm font-bold">
                      {(it.price * it.qty).toLocaleString("fa-IR")} تومان
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="my-4 border-t border-gray-200/70" />

            {/* Discount code */}
            <div className="mb-3">
              <label className="block text-xs mb-1 text-gray-600">
                کد تخفیف
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  placeholder="مثلاً OFF10"
                  className="flex-1 rounded-lg border bg-white border-gray-200/70 px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  className="px-3 py-2 rounded-lg text-sm border bg-white border-gray-200/70 hover:bg-gray-50"
                >
                  اعمال
                </button>
              </div>
            </div>

            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">قیمت کلی</span>
                <span className="font-bold">
                  {subtotal.toLocaleString("fa-IR")} تومان
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">تخفیف</span>
                <span className="font-bold">
                  {discount.toLocaleString("fa-IR")} تومان
                </span>
              </div>
              <div className="flex justify-between text-base">
                <span className="font-extrabold">پرداخت</span>
                <span className="font-extrabold text-emerald-600">
                  {(subtotal - (discount || 0)).toLocaleString("fa-IR")} تومان
                </span>
              </div>
            </div>
            <button
              type="button"
              className="mt-4 w-full h-12 rounded-xl bg-violet-600 text-white font-extrabold shadow hover:bg-violet-700 active:scale-[.99] transition disabled:opacity-60"
              disabled={cartItems.length === 0}
            >
              پرداخت
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
