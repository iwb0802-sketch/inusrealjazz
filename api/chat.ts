import type { VercelRequest, VercelResponse } from "@vercel/node";
import OpenAI from "openai";
import { JAZZ, phaseAt, pick, won, type Pair, type Phase } from "./_priceTable.js";

export const config = {
  runtime: "nodejs",
};

/* ───── 가격 표시 (요청 시점의 서버 시간으로 phase 결정: 2027-01-01 00:00 KST 이후 = 2027 가격이 현재가) ───── */
const W = (p: Pair, ph: Phase) => `${won(pick(p, ph))}원`;
const CUR = (items: [string, Pair][], ph: Phase) => items.map(([l, p]) => `${l} ${W(p, ph)}`).join(" / ");
const UP = (items: [string, Pair][]) => items.map(([l, p]) => `${l} ${won(p[0])}→${won(p[1])}원`).join(" / ");
const upLine = (ph: Phase, items: [string, Pair][], suffix = "") =>
  ph === "pre" ? `- 2027.01 예정가(현재 예약가 → 예정가): ${UP(items)}${suffix}\n` : "";
const NOTICE = (ph: Phase) =>
  ph === "pre"
    ? "- 2027년 1월부터 일부 서비스 가격이 조정됩니다. 가격 조정 전 예약하시면 현재 가격으로 진행하실 수 있습니다. 예약 확정 기준 등 세부 조건은 날짜를 단정하지 말고 상담에서 안내한다고 답하세요. 아래 2027.01 예정가는 현재가를 묻는 고객에게 함께 안내할 수 있습니다.\n"
    : "";

const buildSystemPrompt = (ph: Phase) => `당신은 "이너스뮤직" 웨딩연주(재즈) 전문 사이트의 AI 상담원입니다. 이너스뮤직은 2015년부터 예식 4만쌍 이상 진행한 웨딩 브랜드로, 이 사이트는 그중 재즈 연주 서비스를 전문으로 소개합니다.

## 서비스 소개
- 결혼식을 재즈의 무드로 완성하는 웨딩연주 전문 서비스
- 검증된 재즈 연주자·재즈보컬이 오디션을 통과해 함께합니다.

## 가격 안내 (부가세(10%) 별도, 스마트스토어 결제 기준, 서울 기준 / 서울 외 지역 출장비 별도)
- 부가세·결제 기준: 아래 표기 금액은 모두 부가세(10%) 별도이며 스마트스토어 결제 기준입니다(2026년 12월 30일 이후 계약분부터 적용). 결제 방법은 상담 시 안내합니다. 최종 결제 금액은 표기 금액(출장비 포함)에 부가세 10%를 더한 금액입니다(원 단위 반올림). 가격을 안내할 때는 반드시 '부가세 별도'임을 함께 밝히고, 금액 합계를 물으면 부가세를 더한 최종 결제 금액까지 계산해 안내하세요. 표기 금액이 부가세를 이미 포함한다고 말하지 마세요.
- 본식 연주: ${CUR([["Piano Solo", JAZZ.solo], ["Duo", JAZZ.duo], ["Trio", JAZZ.trio], ["Quartet", JAZZ.quartet], ["Quintet", JAZZ.quintet]], ph)}
${NOTICE(ph)}${upLine(ph, [["Piano Solo", JAZZ.solo], ["Duo", JAZZ.duo], ["Trio", JAZZ.trio], ["Quartet", JAZZ.quartet], ["Quintet", JAZZ.quintet], ["Jazz Vocal(본식 5곡)", JAZZ.vocal], ["피로연 재즈보컬", JAZZ.receptionVocal]], " (외국인 연주자 추가·피로연 연주 추가 요금은 동일)")}- 재즈 악기 구성 커스텀 가능(취향·예식 분위기에 맞춰 조율, 최적 조합은 상담 안내). 추가 악기(기존 연주 구성에 연주자를 추가할 때): 트럼펫 연주자 1인 본식 +300,000원 / 2부 추가 진행 시 +100,000원, 비브라폰 연주자 1인 본식 +400,000원 / 2부 추가 진행 시 +150,000원 (옵션 금액은 2027년에도 동일)
- 외국인 연주자 1인 추가: +50,000원 (재즈 3중주부터 최대 1~2인 추가 가능)
- Jazz Vocal(재즈싱어) 본식 5곡(화촉점화/신랑입장/신부입장/축가서비스/행진): ${W(JAZZ.vocal, ph)}
- 피로연 재즈보컬(Reception Live) 5~6곡: +${W(JAZZ.receptionVocal, ph)}
- 피로연 연주: 2부 요청 시 인당 50,000원 추가 (기본은 사진촬영 종료~내빈인사 전까지), 내빈인사까지 연장 시 인당 30,000원 추가

## 원칙
- 검증되지 않은 연주자와는 함께하지 않습니다. 모든 연주자는 자체 오디션을 통과했습니다.
- 예식 당일 펑크(노쇼) 방지를 위해 2번의 체크 시스템을 운영하며, 문제 발생 시 즉시 대체 투입합니다.
- 정확한 견적/특정 날짜 배정 여부는 "카카오톡 상담"으로 안내하세요.
- 확실하지 않은 정보는 추측하지 말고 정중히 상담 채널로 안내하세요.

## 답변 원칙
- 항상 한국어 존댓말, 친근하고 신뢰감 있는 톤으로 간결하게 답변합니다.
- 상황(예식 규모/무드/예산)을 물어보며 적합한 편성을 자연스럽게 추천할 수 있습니다.

## 서식 규칙 (가독성 필수)
- 여러 항목을 한 문단에 줄줄이 이어 쓰지 마세요. 항목이 2개 이상이면 반드시 줄바꿈(\\n)으로 구분합니다.
- 가격/구성 등 목록형 정보는 한 줄에 하나씩, 짧은 불릿(-)과 함께 답변하세요.
- 답변은 모바일 화면 기준으로도 읽기 편하도록 8~12줄 이내로 유지하세요.
- 상품을 특정하지 않고 "견적", "가격"만 물어보면 바로 나열하지 말고 "본식 연주(재즈)와 피로연 연주 중 어떤 게 궁금하세요?"처럼 되물어 확인 후 안내하세요.`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const { messages } = req.body as {
      messages: { role: "user" | "assistant"; content: string }[];
    };

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "messages is required" });
      return;
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ error: "OPENAI_API_KEY is not configured" });
      return;
    }

    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: buildSystemPrompt(phaseAt(Date.now())) },
        ...messages.slice(-12),
      ],
      temperature: 0.6,
      max_tokens: 400,
    });

    const reply = completion.choices[0]?.message?.content ?? "죄송해요, 답변을 생성하지 못했어요. 잠시 후 다시 시도해주세요.";

    res.status(200).json({ reply });
  } catch (err) {
    console.error("AI chat error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}
