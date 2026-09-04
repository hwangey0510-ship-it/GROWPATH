# GROWPATH

행복한비움 — 정리정돈 컨설팅/방문 서비스 단일 페이지 랜딩

## 프로젝트 개요

"공간을 비우고 행복을 채운다" — ivory + dusty pink + sage 무드의 따뜻하고 차분한 한국어 랜딩페이지.
빌드 도구 없이 React 18 UMD + Babel Standalone CDN으로 동작하는 4+1 파일 구성.

**파일 구성**
- `index.html` — 22줄 셸 (CDN 로드, Babel 트랜스파일)
- `app.jsx` — 11개 섹션 전체 + SVG 일러스트 + Tweaks 패널 연동
- `tweaks-panel.jsx` — Palette / 헤드라인 굵기 / 폰트 / StickyCTA 트윅 UI
- `styles.css` — 모든 스타일 (`--c-*` CSS 변수로만 색 참조)
- `image-slot.js` — About 섹션 상담사 사진 drag-and-drop 슬롯 (Custom Element)

**섹션 순서**: Hero → PainPoints → Differentiators → Programs → HowItWorks → About → Testimonials → FAQ → Pricing → Apply → Footer + StickyCTA

**팔레트 3종**: dawn(기본) / linen / mist

**실데이터로 교체 필요한 곳**
- Hero trust row 3칸 (현재 빈 값)
- 사업자등록번호 `000-00-00000`
- 통신판매업신고 번호

**실행**: `index.html` 을 브라우저로 직접 열면 됨 (별도 서버 불필요)

## 폴더 구조

```
docs/
  10.input/      ← 외부에서 받은 원본 자료 (수정하지 않음)
  20.working/    ← 작업 중인 초안·중간 산출물
  30.output/     ← 최종 결과물 (공유·배포용)
  90.reference/  ← 참고 문서·링크·캡처
```

## 작업 규칙 (Claude가 따라야 할 규칙)

### Skill 구성 규칙
- 사용자가 생성한 Skill은 반드시 `.claude/skills/{스킬명}/SKILL.md` 형태로 만든다.
  (스킬명 폴더를 만들고 그 아래에 `SKILL.md`를 둔다 — `.claude/skills/SKILL.md` 처럼 평탄하게 두지 않는다)
- Skill에서 사용하는 스크립트는 `.claude/skills/{스킬명}/scripts/` 아래에 둔다.
- Skill이 참고하는 문서·예시·데이터 파일은 `.claude/skills/{스킬명}/references/` 아래에 둔다.

## 자주 쓰는 명령

---

이 문서는 Claude가 매 대화 시작 시 자동으로 읽는다.
