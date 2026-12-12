"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export const profileWikiSessionKey = "huyk:profile-wiki-passed";

export function ProfileQuiz({ onClose }: { onClose: () => void }) {
  const [answers, setAnswers] = useState(["", "", ""]);
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const body = document.body;
    const root = document.documentElement;
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const previousBodyStyle = { position: body.style.position, top: body.style.top, left: body.style.left, width: body.style.width, overflow: body.style.overflow };
    const previousRootOverflow = root.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = `-${scrollX}px`;
    body.style.width = "100%";
    dialogRef.current?.querySelector<HTMLInputElement>("input")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); closeRef.current(); return; }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const controls = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('input, button'));
      if (!controls.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      Object.assign(body.style, previousBodyStyle);
      root.style.overflow = previousRootOverflow;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(scrollX, scrollY);
      root.style.scrollBehavior = previousBehavior;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = answers.map((answer) => answer.trim().toLowerCase());
    if (normalized[0] !== "알리스타" || !["디바", "d.va", "dva"].includes(normalized[1]) || !["리아코", "엘리게이", "장크로다일"].includes(normalized[2])) {
      setError("아쉽네요! 틀렸어요!");
      return;
    }
    try {
      sessionStorage.setItem(profileWikiSessionKey, "true");
      sessionStorage.setItem("huyk:profile-wiki-return", "introduce");
      window.location.assign(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${encodeURIComponent("권혁의_나무위키_통합판.html")}`);
    } catch {
      setError("위키를 열 수 없습니다. 브라우저 저장소 설정을 확인해 주세요.");
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="profile-quiz-title" className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto bg-[#EDEDED] p-6 text-[#111] shadow-xl sm:p-8">
        <h2 id="profile-quiz-title" className="break-keep text-lg font-bold leading-snug">권혁의에 대한 정보가 가득 적힌 나무위키로 들어가기 위한 문제!</h2>
        <form onSubmit={submit} className="mt-6 space-y-5">
          {["권혁의 리그오브레전드 주챔피언은?", "권혁의 오버워치 주챔피언은?", "권혁의 최애 포켓몬스터는?"].map((question, index) => (
            <label key={question} className="block text-sm leading-relaxed">
              <span>{index + 1}. {question}</span>
              <input value={answers[index]} onChange={(event) => setAnswers((current) => current.map((answer, i) => i === index ? event.target.value : answer))} placeholder="_" autoComplete="off" className="mt-2 block min-h-11 w-full rounded-none border-0 bg-transparent px-0 py-2 text-base text-black caret-black outline-none placeholder:text-black" />
            </label>
          ))}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <div className="flex justify-end gap-3 pt-1">
            <button type="button" onClick={onClose} className="min-h-11 border border-neutral-500 px-5">닫기</button>
            <button type="submit" className="min-h-11 bg-black px-5 text-white">확인</button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
