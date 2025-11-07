import React, { useCallback, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Record from "@/components/Record";
import ComponentBtn from "@/components/Button";
import ChartCard from "@/components/ChartCard";
import { useMyRecordData } from "@/hooks/useMyRecordData";

export default function MyRecord() {
  const location = useLocation();
  const recordData = useMyRecordData();

  const scrollToSection = useCallback((targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (location.hash) {
      scrollToSection(location.hash.replace("#", ""));
    }
  }, [location.hash, scrollToSection]);

  return <MyRecordView {...recordData} scrollToSection={scrollToSection} />;
}

function MyRecordView({
  status,
  recordSections,
  scrollToSection,
  bodyRecordDate,
  chartDataset,
  rangeOptions,
  activeRange,
  setActiveRange,
  exerciseEntries,
  diaryEntries,
}) {
  return (
    <div className="space-y-14">
      <section>
        <div className="flex flex-wrap gap-4 justify-between items-center my-4">
          {recordSections.map((item, index) => (
            <Record
              key={`${item.name}-${index}`}
              image={item.image}
              buttonLabel={item.buttonLabel}
              name={item.name}
              onClick={() => scrollToSection(item.targetId)}
            />
          ))}
        </div>
      </section>
      <section id="body-record">
        <div className="space-y-6 bg-[#414141] p-6 text-white">
          <div className="flex flex-wrap items-end gap-4">
            <div className="text-sm uppercase tracking-[0.4em] leading-tight">
              <div>BODY</div>
              <div>RECORD</div>
            </div>
            <div className="text-2xl font-semibold">{bodyRecordDate}</div>
          </div>

          <div className="h-64 w-full">
            {status === "loading" ? (
              <div className="h-full w-full animate-pulse rounded-2xl bg-[#5a5a5a]" aria-hidden />
            ) : (
              <ChartCard data={chartDataset} />
            )}
          </div>

          <div className="flex justify-start gap-3 !mt-12" role="tablist" aria-label="Body record range">
            {rangeOptions.map((label) => {
              const isActive = label === activeRange;
              return (
                <button
                  key={label}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Range ${label}`}
                  className={`h-9 w-16 rounded-full border text-sm tracking-wide font-medium transition ${
                    isActive
                      ? "border-[#FFCC21] bg-[#FFCC21] text-[#2E2E2E]"
                      : "border-[#FFCC21] bg-white text-[#FFCC21]"
                  }`}
                  onClick={() => setActiveRange(label)}
                  type="button"
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>
      <section id="my-exercise">
        <div className="space-y-6 bg-[#414141] p-6 text-white">
          <div className="flex flex-wrap items-end gap-4">
            <div className="text-sm uppercase tracking-[0.4em] leading-tight ">
              <div>MY</div>
              <div>EXERCISE</div>
            </div>
            <div className="text-2xl font-semibold">2021.05.21</div>
          </div>

          <div className="max-h-64 overflow-y-auto pr-2">
            <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
              {status === "loading"
                ? Array.from({ length: 8 }).map((_, i) => (
                    <div key={`ex-skel-${i}`} className="h-12 animate-pulse bg-[#5a5a5a]" />
                  ))
                : exerciseEntries.map((item, index) => (
                    <div key={item.id ?? `${item.activity}-${index}`} className="border-b border-[#5F5F5F] py-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex-1 text-sm leading-snug">
                          <div className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                            <span>{item.activity}</span>
                          </div>
                          <div className="pl-5 text-[#FFCC21]">{item.kcal}</div>
                        </div>
                        <div className="text-right text-[#FFCC21]">{item.duration}</div>
                      </div>
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </section>
      <section id="my-diary">
        <div className="text-[color:var(--text-muted-light)]">
          <div className="text-2xl font-semibold uppercase tracking-[0.2em]">MY DIARY</div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {diaryEntries.map((entry, index) => (
              <article
                key={entry.id ?? `diary-${index}`}
                className="space-y-4 border border-[#707070] p-4 text-left text-sm leading-relaxed"
              >
                <div className="space-y-1">
                  <div className="text-base font-semibold">{entry.date}</div>
                  <div className="text-xs text-[color:var(--text-muted-light)]">{entry.time}</div>
                </div>
                <div className="text-xs text-[color:var(--text-muted-light)] whitespace-pre-line">{entry.description}</div>
              </article>
            ))}
          </div>
          <div className="flex items-center justify-center py-16">
            <ComponentBtn label="自分の日記をもっと見る" />
          </div>
        </div>
      </section>
    </div>
  );
}
