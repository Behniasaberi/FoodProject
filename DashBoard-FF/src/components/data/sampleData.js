export const sampleData = {
  inventory: [
    { name: "Tomatoes", quantity: 50 },
    { name: "Cheese", quantity: 20 },
    { name: "Chicken", quantity: 35 },
  ],
  revenue: {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    values: [
      3200, 4100, 5200, 4800, 6100, 7300, 6900, 7600, 8100, 7900, 8400, 9000,
    ],
  },
  foods: [
    { name: "برگر", rating: 4.5, image: "/assets/images/burger.jpg" },
    { name: "پیتزا", rating: 4.7, image: "/assets/images/pizza.jpg" },
    { name: "سوشی", rating: 4.9, image: "/assets/images/sushi.jpg" },
    { name: "پاستا", rating: 4.3, image: "/assets/images/pasta.jpg" },
  ],
  tasks: [
    { label: "آماده‌سازی مواد اولیه", count: 5 },
    { label: "نظافت آشپزخانه", count: 10 },
    { label: "بررسی موجودی", count: 3 },
    { label: "به‌روزرسانی منو", count: 2 },
  ],
  meetings: [
    { title: "جلسه مدیران", time: "۱۰:۰۰" },
    { title: "جلسه کارکنان", time: "۱۴:۰۰" },
  ],
  team: { chefs: 5, waiters: 10, cashiers: 3 },
  activity: [
    {
      date: "۸ اسفند ۱۴۰۱",
      timeAgo: "۱ روز پیش",
      title: "به‌روزرسانی محصول",
      description: "توضیح کوتاه در مورد تغییرات اخیر محصول",
    },
    {
      date: "۱۵ مهر ۱۴۰۲",
      timeAgo: "امروز",
      title: "تلوی مثل محصول شما",
      description: "متنی نمونه برای نمایش رویداد",
    },
    {
      date: "۲۰ شهریور ۱۴۰۲",
      timeAgo: "۱۲:۰۰",
      title: "تلوی مثل محصول شما",
      description: "متن نمایشی برای تست",
    },
  ],
  recentSales: [
    { name: "ژاله کوپر", time: "۱۰ دقیقه پیش", amount: "$۲۰۰.۰۰" },
    { name: "بروکلین سیمونز", time: "۱۹ دقیقه پیش", amount: "$۹۷۰.۰۰" },
    { name: "لِسلی الکساندر", time: "۲ ساعت پیش", amount: "$۳۰۰.۰۰" },
    { name: "تراویس رایت", time: "۸ ساعت پیش", amount: "$۴۵۰.۰۰" },
    { name: "مارک گرین", time: "۱ روز پیش", amount: "$۷۶۸.۰۰" },
  ],
  workTimeline: [
    {
      label: "تحلیل",
      texts: ["تحلیل", "", "", ""],
      blocks: ["bg-indigo-500", null, null, null],
    },
    {
      label: "طراحی",
      texts: ["", "طراحی", "", ""],
      blocks: [null, "bg-emerald-500", null, null],
    },
    {
      label: "کدنویسی",
      texts: ["", "", "کدنویسی", ""],
      blocks: [null, null, "bg-amber-500", null],
    },
    {
      label: "تست",
      texts: ["", "", "", "تست"],
      blocks: [null, null, null, "bg-blue-500"],
    },
  ],
  orders: {
    labels: [
      "فروردین",
      "اردیبهشت",
      "خرداد",
      "تیر",
      "مرداد",
      "شهریور",
      "مهر",
      "آبان",
      "آذر",
      "دی",
      "بهمن",
      "اسفند",
    ],
    values: [120, 150, 180, 160, 200, 220, 190, 210, 230, 240, 260, 280],
  },
};
