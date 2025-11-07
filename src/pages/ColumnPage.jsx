import React from "react";
import ComponentBtn from "@/components/Button";
import { useColumnPageData } from "@/hooks/useColumnPageData";

export default function ColumnPage() {
  const columnData = useColumnPageData();
  return <ColumnPageView {...columnData} />;
}

function ColumnPageView({ status, topics, columnList }) {
  return (
    <div className="space-y-14">
      <section>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {topics.map((card) => (
            <div
              key={card.title}
              className="flex h-40 cursor-pointer flex-col items-center justify-center bg-[#414141] text-center"
            >
              <div className="text-lg font-semibold uppercase tracking-[0.2em] text-[#FFCC21]">{card.title}</div>
              <div className="mt-2 h-px w-12 bg-white" />
              <div className="mt-2 text-sm text-white">{card.subtitle}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {status === "loading"
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={`col-skeleton-${i}`} className="h-64 animate-pulse bg-[#e5e7eb]" />
              ))
            : columnList.map((column) => (
                <div key={column.id} className="space-y-3 cursor-pointer text-[color:var(--text-muted-light)]">
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={column.image}
                      alt={column.title}
                      className="h-full w-full object-cover object-[center_top]"
                      loading="lazy"
                      decoding="async"
                      height="192"
                      width="320"
                    />
                    <div className="absolute bottom-0 left-0 flex items-center gap-4 bg-[#FFCC21] px-3 py-2 text-sm font-semibold text-[#414141]">
                      <span>{column.date}</span>
                      <span>{column.time}</span>
                    </div>
                  </div>
                  <div className="text-sm leading-relaxed text-[color:var(--text-muted-light)] tracking-[0.02em]">{column.title}</div>
                  <div className="flex flex-wrap gap-2 text-xs text-[#FFCC21]">
                    {column.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
        </div>

        <div className="flex items-center justify-center py-16">
          <ComponentBtn label="コラムをもっと見る" />
        </div>
      </section>
    </div>
  );
}
