import { useCallback, useEffect, useMemo, useState } from "react";
import chartData from "@/data/chartData";
import RCM01 from "@/assets/MyRecommend-1.jpg";
import RCM02 from "@/assets/MyRecommend-2.jpg";
import RCM03 from "@/assets/MyRecommend-3.jpg";

const RECORD_IMAGE_MAP = {
  "my-recommend-1": RCM01,
  "my-recommend-2": RCM02,
  "my-recommend-3": RCM03,
};

const FALLBACK_RECORD_DATA = {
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
    chart: chartData,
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

export function useMyRecordData() {
  const [recordData, setRecordData] = useState(null);
  const [status, setStatus] = useState("idle");
  const [activeRange, setActiveRange] = useState("年");

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        setStatus("loading");
        const response = await fetch("/api/my-record");
        if (!response.ok) {
          throw new Error(`Failed to fetch record data: ${response.status}`);
        }
        const payload = await response.json();
        if (mounted) {
          setRecordData(payload);
          setStatus("success");
          const initialRange = payload?.bodyRecord?.ranges?.[payload.bodyRecord.ranges.length - 1];
          if (initialRange) {
            setActiveRange(initialRange);
          }
        }
      } catch (error) {
        console.error(error);
        if (mounted) {
          setStatus("error");
          setActiveRange(FALLBACK_RECORD_DATA.bodyRecord.ranges.slice(-1)[0]);
        }
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const resolvedRecordData = useMemo(
    () => ({
      ...FALLBACK_RECORD_DATA,
      ...recordData,
      bodyRecord: {
        ...FALLBACK_RECORD_DATA.bodyRecord,
        ...(recordData?.bodyRecord ?? {}),
        chart: recordData?.bodyRecord?.chart ?? FALLBACK_RECORD_DATA.bodyRecord.chart,
        ranges: recordData?.bodyRecord?.ranges ?? FALLBACK_RECORD_DATA.bodyRecord.ranges,
      },
      recordSections: recordData?.recordSections ?? FALLBACK_RECORD_DATA.recordSections,
      exerciseEntries: recordData?.exerciseEntries ?? FALLBACK_RECORD_DATA.exerciseEntries,
      diaryEntries: recordData?.diaryEntries ?? FALLBACK_RECORD_DATA.diaryEntries,
    }),
    [recordData]
  );

  const recordSections = useMemo(
    () =>
      resolvedRecordData.recordSections.map((section) => ({
        ...section,
        image: RECORD_IMAGE_MAP[section.imageKey] ?? RECORD_IMAGE_MAP["my-recommend-1"],
      })),
    [resolvedRecordData.recordSections]
  );

  const rangeOptions = resolvedRecordData.bodyRecord.ranges;
  const chartDataset = resolvedRecordData.bodyRecord.chart;
  const bodyRecordDate = resolvedRecordData.bodyRecord.date;
  const exerciseEntries = resolvedRecordData.exerciseEntries;
  const diaryEntries = resolvedRecordData.diaryEntries;

  const handleRangeChange = useCallback((nextRange) => {
    setActiveRange(nextRange);
  }, []);

  return {
    status,
    activeRange,
    bodyRecordDate,
    chartDataset,
    rangeOptions,
    recordSections,
    exerciseEntries,
    diaryEntries,
    setActiveRange: handleRangeChange,
  };
}
