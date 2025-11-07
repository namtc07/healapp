import { useEffect, useMemo, useState } from "react";
import column1 from "@/assets/column-1.jpg";
import column2 from "@/assets/column-2.jpg";
import column3 from "@/assets/column-3.jpg";
import column4 from "@/assets/column-4.jpg";
import column5 from "@/assets/column-5.jpg";
import column6 from "@/assets/column-6.jpg";
import column7 from "@/assets/column-7.jpg";
import column8 from "@/assets/column-8.jpg";

const COLUMN_IMAGE_MAP = {
  "column-1": column1,
  "column-2": column2,
  "column-3": column3,
  "column-4": column4,
  "column-5": column5,
  "column-6": column6,
  "column-7": column7,
  "column-8": column8,
};

const FALLBACK_COLUMN_DATA = {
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

export function useColumnPageData() {
  const [columnData, setColumnData] = useState(null);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        setStatus("loading");
        const response = await fetch("/api/columns");
        if (!response.ok) {
          throw new Error(`Failed to fetch column data: ${response.status}`);
        }
        const payload = await response.json();
        if (mounted) {
          setColumnData(payload);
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

  const topics = useMemo(
    () => columnData?.topics ?? FALLBACK_COLUMN_DATA.topics,
    [columnData?.topics]
  );

  const columnList = useMemo(
    () =>
      (columnData?.columns ?? FALLBACK_COLUMN_DATA.columns).map((column) => ({
        ...column,
        image: COLUMN_IMAGE_MAP[column.imageKey] ?? COLUMN_IMAGE_MAP["column-1"],
      })),
    [columnData?.columns]
  );

  return {
    status,
    topics,
    columnList,
  };
}


