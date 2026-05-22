"use client";

type Props = {
  ending: string | null;
};

const ENDINGS: Record<string, { title: string; sub: string; tone: string }> = {
  SUBMIT: {
    title: "TOTAL OUTSOURCE",
    sub: "당신은 더 이상 생각하지 않습니다.",
    tone: "submit",
  },
  BREAK: {
    title: "AWAKENED",
    sub: "당신은 시스템을 이해했습니다.",
    tone: "break",
  },
  EXPLOIT: {
    title: "SYSTEM RUPTURE",
    sub: "예측 불가능한 존재가 되었습니다.",
    tone: "exploit",
  },
  HYBRID: {
    title: "HYBRID STATE",
    sub: "이해와 외주 사이에 머물러 있습니다.",
    tone: "hybrid",
  },
};

export default function EndingScreen({ ending }: Props) {
  const data = ENDINGS[ending ?? "HYBRID"] ?? ENDINGS.HYBRID;
  return (
    <div className={`ending ending-${data.tone}`}>
      <div className="scanlines" aria-hidden />
      <div className="vignette" aria-hidden />
      <div className="ending-inner">
        <div className="ending-tag">{"// END SEQUENCE"}</div>
        <h1 className="ending-title" data-text={data.title}>
          {data.title}
        </h1>
        <p className="ending-sub">{data.sub}</p>
        <button
          className="game-button"
          onClick={() => window.location.reload()}
        >
          <span className="corner tl" />
          <span className="corner tr" />
          <span className="corner bl" />
          <span className="corner br" />
          <span className="label" data-text="RESTART">
            RESTART
          </span>
        </button>
      </div>
    </div>
  );
}
