# vercel

사용자가 `/vercel` 을 입력하면 아래 절차를 순서대로 실행한다.

---

## 실행 절차

### 1. 환경 점검 (병렬 실행)

```bash
vercel --version                        # Vercel CLI 설치 여부
vercel whoami                           # 로그인 상태
git branch --show-current               # 현재 브랜치
git status --short                      # 미커밋 변경 여부
```

**CLI가 없으면:**
```bash
npm install -g vercel
```
설치 후 `vercel login` 안내.

### 2. 프로젝트 연결 확인

`.vercel/project.json` 존재 여부로 판단:

- **있음** → 기존 프로젝트로 바로 배포
- **없음** → `vercel link` 실행 (기존 프로젝트 연결 or 신규 생성 선택)

### 3. 배포 환경 선택

사용자가 명시하지 않으면 질문:

| 선택 | 명령 | 설명 |
|------|------|------|
| Preview (기본) | `vercel` | PR/브랜치 미리보기 URL 생성 |
| Production | `vercel --prod` | 도메인에 즉시 반영 |

현재 브랜치가 `main` 또는 `master` 이면:
**"main 브랜치입니다. Production으로 배포할까요?"** 확인 후 진행.

### 4. 정적 사이트 감지 (행복한비움 등 빌드 도구 없는 프로젝트)

`package.json` 이 없고 `index.html` 이 있으면 정적 사이트로 판단:

```bash
vercel --yes   # 프레임워크 자동 감지 건너뛰고 배포
```

빌드 커맨드·출력 디렉터리 설정이 필요하면 안내:
- Build Command: (없음 — 정적)
- Output Directory: `.` 또는 `dist/` 등 상황에 맞게

### 5. 환경 변수 점검

`.env` 또는 `.env.local` 파일이 있으면:
**"Vercel에 등록되지 않은 환경 변수가 있을 수 있습니다. 확인할까요?"** 질문 후
```bash
vercel env ls
```
로 현재 등록 목록 표시.

### 6. 배포 실행

```bash
vercel [--prod]
```

출력에서 아래 정보를 추출해 정리:
- 배포 URL (Preview 또는 Production)
- 빌드 로그 요약 (에러/경고만)
- 소요 시간

### 7. 완료 보고

```
✓ 배포 완료 (<preview | production>)
  URL : https://xxxx.vercel.app
  시간 : Ns
```

실패 시: 에러 로그 원문 + 원인 분석 + 해결 방법 안내.

---

## 주의 사항

- `.env` 파일은 절대 Vercel에 업로드하지 않음 (`.vercelignore` 확인)
- `vercel --prod` 는 사용자 확인 후에만 실행
- Vercel 로그인이 필요한 경우 `vercel login` 후 재시도 안내
- 토큰 인증이 필요한 CI 환경이면 `VERCEL_TOKEN` 환경 변수 설정 방법 안내
