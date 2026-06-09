# github-commit

사용자가 `/github-commit` 을 입력하면 아래 절차를 순서대로 실행한다.

---

## 실행 절차

### 1. 저장소 상태 파악 (병렬 실행)

```bash
git status          # 변경 파일 목록
git diff            # unstaged 변경 내용
git diff --cached   # staged 변경 내용
git log --oneline -5  # 최근 커밋 스타일 파악
```

### 2. 커밋 범위 결정

- 사용자가 파일을 지정한 경우 → 해당 파일만 stage
- 지정이 없으면 변경된 파일 전체를 사용자에게 요약해서 보여주고,
  **"전체를 커밋할까요, 아니면 특정 파일만 선택할까요?"** 확인 후 진행
- `.env`, `*secret*`, `*credential*`, `*.key` 패턴 파일이 포함된 경우
  **반드시 경고하고 제외**

### 3. 커밋 메시지 작성 규칙

최근 커밋 로그 스타일을 따른다. 스타일 정보가 없으면 아래 기본 형식 사용:

```
<type>: <한 줄 요약> (한국어 또는 영어, 50자 이내)

[선택] 변경 이유나 맥락 (body, 72자 줄바꿈)
```

`type` 값:
| type     | 사용 시점 |
|----------|----------|
| feat     | 새 기능 추가 |
| fix      | 버그 수정 |
| design   | UI/디자인 변경 (로직 무관) |
| refactor | 기능 변화 없는 코드 정리 |
| docs     | 문서·주석 변경 |
| chore    | 빌드·설정·의존성 변경 |
| style    | 포맷, 공백, 세미콜론 등 |

### 4. 커밋 실행

```bash
git add <파일 목록>
git commit -m "$(cat <<'EOF'
<커밋 메시지>

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
EOF
)"
```

### 5. Push 여부 확인

커밋 성공 후:
- 원격 브랜치가 설정되어 있으면: **"origin에 push할까요?"** 질문
- 설정이 없으면: push 없이 커밋 완료 안내

### 6. 완료 보고

다음 형식으로 한 줄 요약:

```
✓ 커밋 완료: "<커밋 메시지 첫 줄>" (파일 N개)
```

---

## 주의 사항

- `--no-verify`, `--force`, `--amend` 는 사용자가 명시적으로 요청할 때만 사용
- main/master 브랜치에 force push 는 거부하고 경고
- 커밋할 변경 사항이 없으면 즉시 안내하고 종료
- git 저장소가 아닌 경우 `git init` 여부를 먼저 질문
