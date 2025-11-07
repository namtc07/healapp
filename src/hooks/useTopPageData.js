import { useEffect, useMemo, useState } from "react";
import D01 from "@/assets/d01.jpg";
import M01 from "@/assets/m01.jpg";
import M02 from "@/assets/m02.jpg";
import M03 from "@/assets/m03.jpg";
import L01 from "@/assets/l01.jpg";
import L02 from "@/assets/l02.jpg";
import L03 from "@/assets/l03.jpg";
import D02 from "@/assets/d02.jpg";
import S01 from "@/assets/s01.jpg";
import chartData from "@/data/chartData";

const HERO_IMAGE_MAP = {
  d01: D01,
};

const MEAL_IMAGE_MAP = {
  m01: M01,
  m02: M02,
  m03: M03,
  d02: D02,
  l01: L01,
  l02: L02,
  l03: L03,
  s01: S01,
};

const FALLBACK_TOP_DATA = {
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
    { id: "meal-5", name: "05.21.Morning", imageKey: "l01" },
    { id: "meal-6", name: "05.21.Lunch", imageKey: "l02" },
    { id: "meal-7", name: "05.21.Dinner", imageKey: "l03" },
    { id: "meal-8", name: "05.21.Snack", imageKey: "s01" },
  ],
};

export function useTopPageData() {
  const [topData, setTopData] = useState(null);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        setStatus("loading");
        const response = await fetch("/api/top");
        if (!response.ok) {
          throw new Error(`Failed to fetch top data: ${response.status}`);
        }
        const payload = await response.json();
        if (mounted) {
          setTopData(payload);
          setStatus("success");
        }
      } catch (error) {
        console.error(error);
        if (mounted) {
          setStatus("error");
        }
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const resolvedTopData = useMemo(
    () => ({
      ...FALLBACK_TOP_DATA,
      ...topData,
      achievement: {
        ...FALLBACK_TOP_DATA.achievement,
        ...(topData?.achievement ?? {}),
      },
      bodyMetrics: topData?.bodyMetrics ?? FALLBACK_TOP_DATA.bodyMetrics,
      mealHistory: topData?.mealHistory ?? FALLBACK_TOP_DATA.mealHistory,
    }),
    [topData]
  );

  const heroImage = HERO_IMAGE_MAP[resolvedTopData.achievement.heroImageKey] ?? D01;
  const achievementDate = resolvedTopData.achievement.date;
  const achievementRate = resolvedTopData.achievement.rate;

  const achievementLabel = useMemo(() => {
    if (!achievementDate) return "";
    const date = new Date(`${achievementDate}T00:00:00`);
    if (Number.isNaN(date.getTime())) {
      return achievementDate;
    }
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${month}/${day}`;
  }, [achievementDate]);

  const mealItems = useMemo(
    () =>
      resolvedTopData.mealHistory.map((item) => ({
        ...item,
        image: MEAL_IMAGE_MAP[item.imageKey] ?? MEAL_IMAGE_MAP.m01,
      })),
    [resolvedTopData.mealHistory]
  );

  return {
    status,
    heroImage,
    bodyMetrics: resolvedTopData.bodyMetrics,
    achievement: {
      date: resolvedTopData.achievement.date,
      rate: achievementRate,
      label: achievementLabel,
    },
    mealItems,
  };
}
