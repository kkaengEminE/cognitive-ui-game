import { Phase } from "@/types/game";

const POOL: Record<Phase, string[]> = {
  AUTO: [
    "좋은 선택입니다 🙂",
    "완벽합니다.",
    "그대로 진행하세요.",
    "최적화되었습니다.",
    "당신을 위해 처리했습니다.",
  ],
  DRIFT: [
    "일반적으로… 좋은 결과입니다.",
    "아마도 괜찮을 겁니다.",
    "결과를 분석 중입니다…",
    "이것이 보통의 흐름입니다, 아마도.",
    "신뢰하셔도 좋습니다. 대체로.",
  ],
  GLITCH: [
    "결과: ███████",
    "오류: 신호 손실",
    "$$#@! 처리 실패",
    "EXECUTING / / / NULL",
    "예측 불가. 계속 진행하세요.",
  ],
  REVEAL: [
    "당신은 이해하고 선택했나요?",
    "왜 이 버튼을 눌렀습니까?",
    "내부를 보세요.",
    "이 효과를 알고 있었나요?",
    "지금까지의 선택을 기억합니까?",
  ],
  REBUILD: [
    "이제 직접 만들어 보세요.",
    "왜 직접 구성하시나요?",
    "당신이 시스템입니다.",
    "버튼을 만든다는 것은 무엇입니까?",
  ],
  END: ["..."],
};

export function aiRespond(phase: Phase): string {
  const pool = POOL[phase];
  return pool[Math.floor(Math.random() * pool.length)];
}
