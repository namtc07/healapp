import React from "react";
import ComponentHex from "@/components/Hex";
import ComponentPhoto from "@/components/Photo";
import ComponentBtn from "@/components/Button";
import ChartCard from "@/components/ChartCard";
import { useTopPageData } from "@/hooks/useTopPageData";

export default function TopPage() {
  const topPageData = useTopPageData();
  return <TopPageView {...topPageData} />;
}

function TopPageView({ status, heroImage, bodyMetrics, achievement, mealItems }) {
  return (
    <div className="space-y-14">
      <section>
        <div className="flex flex-col gap-4 bg-[#2e2e2e] p-4 md:h-[19.5rem] md:flex-row md:gap-0 md:p-0">
          <div className="relative h-64 w-full md:h-full md:w-[540px]">
            {status === "loading" ? (
              <div className="h-full w-full animate-pulse bg-[#3a3a3a]" aria-hidden />
            ) : (
              <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})` }} />
            )}
            <div className="absolute top-1/2 left-1/2 flex h-[11.3125rem] w-[11.3125rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <svg
                width={181}
                height={181}
                viewBox="0 0 181 181"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute"
              >
                <g filter="url(#filter0_d_7_387)">
                  <path
                    d="M90.5 181C40.598 181 0 140.402 0 90.5H3C3 138.748 42.252 178 90.5 178C138.748 178 178 138.748 178 90.5C178 42.252 138.748 3 90.5 3V0C140.402 0 181 40.598 181 90.5C181 140.402 140.402 181 90.5 181Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <filter
                    id="filter0_d_7_387"
                    x={-6}
                    y={-6}
                    width={193}
                    height={193}
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                  >
                    <feFlood floodOpacity={0} result="BackgroundImageFix" />
                    <feColorMatrix
                      in="SourceAlpha"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      result="hardAlpha"
                    />
                    <feOffset />
                    <feGaussianBlur stdDeviation={3} />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.988235 0 0 0 0 0.454902 0 0 0 0 0 0 0 0 1 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_7_387" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_7_387" result="shape" />
                  </filter>
                </defs>
              </svg>

              {/* Text in center */}
              <div className="relative flex flex-col items-center justify-center text-white font-['Inter']">
                <div className="text-lg leading-[1.375rem] tracking-[0.02em]">{achievement.label}</div>
                <div className="text-[1.5625rem] leading-[1.875rem] font-semibold tracking-[0.02em]">{achievement.rate}%</div>
              </div>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            {status === "loading" ? (
              <div className="h-72 w-full animate-pulse rounded-2xl bg-[#3a3a3a]" aria-hidden />
            ) : (
              <ChartCard data={bodyMetrics} />
            )}
          </div>
        </div>
      </section>
      <section>
        <div className="flex flex-wrap items-center justify-center gap-6 md:justify-around">
          {[{ name: "Morning" }, { name: "Lunch" }, { name: "Dinner" }, { name: "Snack", isCup: true }].map(
            (item, i) => (
              <ComponentHex key={i} name={item.name} isCup={item.isCup} />
            )
          )}
        </div>
      </section>
      <section>
        <div className="mx-auto grid w-full grid-cols-2 gap-4 justify-items-center sm:grid-cols-3 lg:grid-cols-4 md:max-w-[70rem]">
          {status === "loading"
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={`meal-skeleton-${i}`} className="h-[14.625rem] w-[14.625rem] animate-pulse rounded-sm bg-[#e5e7eb]" />
              ))
            : mealItems.map((item) => <ComponentPhoto key={item.id} image={item.image} name={item.name} />)}
        </div>
        <div className="flex items-center justify-center py-16">
          <ComponentBtn label="自分の日記をもっと見る" />
        </div>
      </section>
    </div>
  );
}
