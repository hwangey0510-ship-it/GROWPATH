# push

사용자가 `/push` 를 입력하면 아래 절차를 순서대로 실행한다.

---

## 실행 절차

### 1. 현재 상태 파악 (병렬 실행)

```bash
git status --short
git log --oneline @{u}..HEAD 2>/dev/null || git log --oneline -5
git remote -v
git branch --show-current
```

### 2. Push 전 안전 점검

아래 항목을 확인하고 문제가 있으면 경고 후 중단:

| 점검 항목 | 처리 |
|----------|------|
| 커밋되지 않은 변경이 있음 | 경고 — "커밋 후 push 하시겠어요?" 질문 |
| 현재 브랜치가 `main` 또는 `master` | "main 브랜치입니다. 계속 push할까요?" 확인 |
| 원격 브랜치가 없음 (`-u` 필요) | upstream 설정 포함해서 push |
| 로컬이 원격보다 뒤처짐 (diverged) | `git pull --rebase` 권유, force push 는 하지 않음 |

### 3. Push 실행

**원격 브랜치가 이미 설정된 경우:**
```bash
git push
```

**원격 브랜치가 없는 경우 (첫 push):**
```bash
git push -u origin <현재 브랜치명>
```

**사용자가 `--force` 또는 `-f` 를 명시적으로 요청한 경우에만:**
```bash
git push --force-with-lease   # --force 보다 안전한 대안 사용
```
단, `main`/`master` 브랜치에는 force push 거부.

### 4. 완료 보고

성공 시:
```
✓ Push 완료: <브랜치명> → origin/<브랜치명>
  └ 커밋 N개 전송
```

실패 시: 에러 메시지 원문과 함께 원인 및 해결 방법 안내.

---

## 주의 사항

- `--no-verify` 는 사용자가 명시 요청 시에만 사용
- `main`/`master` force push 는 무조건 거부
- git 저장소가 아니거나 원격(remote)이 없으면 즉시 안내 후 종료
