"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import Link from "next/link";

function Card({ item }) {
  const images =
    item.images && item.images.length > 0 ? item.images : [item.image];
  const hasSlider = images.length > 1;
  const route = item.route || "/";
  const isExternal = route.startsWith("http");

  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const lastSwipeTime = useRef(0);

  const goTo = (index) => {
    setCurrent((index + images.length) % images.length);
  };

  const handleTouchStart = (e) => {
    if (e.target.closest?.("button")) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (e.target.closest?.("button")) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 40) {
      lastSwipeTime.current = Date.now();
      goTo(deltaX < 0 ? current + 1 : current - 1);
    }
  };

  const handleImageClick = (e) => {
    if (Date.now() - lastSwipeTime.current < 400) {
      e.preventDefault();
    }
  };

  const captionContent = (
    <div className="p-4">
      <span className="inline-block bg-red-500 text-white px-2 py-1 text-xs font-bold uppercase rounded mb-2">
        New
      </span>
      <h2 className="text-xl font-bold text-[#9b242d]">{item.date}</h2>
      <h3 className="text-md text-gray-700">{item.location}</h3>
    </div>
  );

  const renderWrapper = (children, className = "block", onClickHandler) =>
    isExternal ? (
      <a
        href={route}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClickHandler}
        className={className}
      >
        {children}
      </a>
    ) : (
      <Link href={route} legacyBehavior>
        <a onClick={onClickHandler} className={className}>
          {children}
        </a>
      </Link>
    );

  return (
    <div className="border rounded-lg overflow-hidden shadow-lg m-4 bg-white transform transition-transform hover:scale-105 lg:w-[350px]">
      {hasSlider ? (
        <>
          <div
            className="relative aspect-square w-full overflow-hidden touch-pan-y select-none bg-slate-100"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {renderWrapper(
              <div
                className="flex h-full w-full transition-transform duration-300 ease-out"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {images.map((src, idx) => (
                  <div
                    key={`${src}-${idx}`}
                    className="relative h-full w-full shrink-0"
                  >
                    <Image
                      src={src}
                      fill
                      sizes="(max-width: 768px) 100vw, 350px"
                      alt={`${item.date} - Photo ${idx + 1}`}
                      className="object-cover"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>,
              "block h-full w-full",
              handleImageClick
            )}

            <span className="pointer-events-none absolute right-2 top-2 z-10 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white">
              {current + 1} / {images.length}
            </span>

            <button
              type="button"
              onClick={() => goTo(current - 1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 pb-0.5 text-xl leading-none text-white hover:bg-black/80"
            >
              &#8249;
            </button>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 pb-0.5 text-xl leading-none text-white hover:bg-black/80"
            >
              &#8250;
            </button>

            <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {images.map((src, idx) => (
                <button
                  key={`${src}-dot-${idx}`}
                  type="button"
                  aria-label={`Go to image ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className={`h-2 rounded-full transition-all ${
                    current === idx ? "w-5 bg-white" : "w-2 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>

          {renderWrapper(captionContent)}
        </>
      ) : (
        renderWrapper(
          <>
            <Image
              src={images[0]}
              width={400}
              height={200}
              alt={route}
              className="w-full h-auto object-cover"
            />
            {captionContent}
          </>
        )
      )}
    </div>
  );
}

export default Card;