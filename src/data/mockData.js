import chartData from "@/data/chartData";

export const mockAuth = {
  credentials: {
    email: "tanaka@example.com",
    password: "password123",
  },
  user: {
    id: "user-001",
    name: "田中 太郎",
    email: "tanaka@example.com",
    role: "member",
    avatarColor: "#FF963C",
  },
  token: "mock-token-12345",
};

export const mockTopData = {
  achievement: {
    date: "2021-05-21",
    rate: 75,
    heroImageKey: "d01",
  },
  bodyMetrics: chartData,
  mealHistory: [
    { id: "meal-1", name: "05.21.Morning", imageKey: "m01" },
    { id: "meal-2", name: "05.21.Lunch", imageKey: "m02" },
    { id: "meal-3", name: "05.21.Dinner", imageKey: "m03" },
    { id: "meal-4", name: "05.21.Snack", imageKey: "d02" },
    { id: "meal-5", name: "05.20.Morning", imageKey: "l01" },
    { id: "meal-6", name: "05.20.Lunch", imageKey: "l02" },
    { id: "meal-7", name: "05.20.Dinner", imageKey: "l03" },
    { id: "meal-8", name: "05.20.Snack", imageKey: "s01" },
  ],
};

export const mockMyRecord = {
  recordSections: [
    {
      id: "body",
      buttonLabel: "自分のカラダの記録",
      name: "BODY RECORD",
      targetId: "body-record",
      imageKey: "my-recommend-1",
    },
    {
      id: "exercise",
      buttonLabel: "自分の運動の記録",
      name: "MY EXERCISE",
      targetId: "my-exercise",
      imageKey: "my-recommend-2",
    },
    {
      id: "diary",
      buttonLabel: "自分の日記",
      name: "MY DIARY",
      targetId: "my-diary",
      imageKey: "my-recommend-3",
    },
  ],
  bodyRecord: {
    date: "2021.05.21",
    chart: [
      { date: "6月", weight: 80, bodyFat: 82 },
      { date: "7月", weight: 79, bodyFat: 81 },
      { date: "8月", weight: 75, bodyFat: 78 },
      { date: "9月", weight: 76, bodyFat: 77 },
      { date: "10月", weight: 74, bodyFat: 73 },
      { date: "11月", weight: 72, bodyFat: 71 },
      { date: "12月", weight: 73, bodyFat: 69 },
      { date: "1月", weight: 70, bodyFat: 67 },
      { date: "2月", weight: 69, bodyFat: 66 },
      { date: "3月", weight: 68, bodyFat: 63 },
      { date: "4月", weight: 67, bodyFat: 61 },
      { date: "5月", weight: 68, bodyFat: 60 },
    ],
    ranges: ["日", "週", "月", "年"],
  },
  exerciseEntries: Array.from({ length: 8 }).map((_, index) => ({
    id: `exercise-${index}`,
    activity: "家事全般（立位・軽い）",
    kcal: "26kcal",
    duration: "10 min",
  })),
  diaryEntries: Array.from({ length: 8 }).map((_, index) => ({
    id: `diary-${index}`,
    date: "2021.05.21",
    time: "23:25",
    description:
      "私の日記の記録が一部表示されます。テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト...",
  })),
};

export const mockColumns = {
  topics: [
    { id: "topic-1", title: "RECOMMENDED COLUMN", subtitle: "オススメ" },
    { id: "topic-2", title: "RECOMMENDED DIET", subtitle: "ダイエット" },
    { id: "topic-3", title: "RECOMMENDED BEAUTY", subtitle: "美容" },
    { id: "topic-4", title: "RECOMMENDED HEALTH", subtitle: "健康" },
  ],
  columns: Array.from({ length: 8 }).map((_, index) => ({
    id: `column-${index + 1}`,
    imageKey: `column-${((index % 8) + 1).toString()}`,
    date: "2021.05.17",
    time: "23:25",
    title: "私の日記の記録が一部表示されます。",
    description:
      "テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…",
    tags: ["#魚料理", "#和食", "#DHA"],
  })),
};
