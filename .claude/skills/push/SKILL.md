# push 스킬

사용자가 `/push`를 입력하면 현재 브랜치를 원격 저장소에 푸시한다.

## 실행 방법

`/push` — 현재 브랜치를 origin에 푸시  
`/push <remote>` — 지정한 remote에 푸시 (기본값: origin)

## 수행 절차

### 1. 사전 확인

아래 명령을 병렬로 실행한다.

```
git status
git log --oneline origin/<현재브랜치>..HEAD   (upstream이 있는 경우)
git remote -v
```

확인 항목:

- git 저장소가 아닌 경우 → "git 저장소가 아닙니다."를 출력하고 종료한다.
- remote가 없는 경우 → "원격 저장소가 설정되지 않았습니다. `git remote add origin <URL>`로 추가하세요."를 출력하고 종료한다.
- 커밋되지 않은 변경 사항이 있는 경우 → "커밋되지 않은 변경 사항이 있습니다. 먼저 `/commit`을 실행하세요."를 출력하고 종료한다.

### 2. upstream 설정 여부 확인

현재 브랜치에 upstream이 설정되어 있지 않으면 `-u` 플래그를 붙여 푸시한다.

```
git push -u origin <현재브랜치>
```

upstream이 이미 있으면 일반 푸시한다.

```
git push
```

### 3. main / master 브랜치 보호

현재 브랜치가 `main` 또는 `master`인 경우 → 사용자에게 확인을 요청한다.

```
⚠️  main 브랜치에 직접 푸시하려 합니다. 계속하시겠습니까? (yes/no)
```

`yes`가 아닌 응답이면 중단한다.

### 4. 결과 보고

푸시 성공 시 아래 형식으로 출력한다.

```
✔ origin/<브랜치명>  <최신 커밋 해시>  <커밋 메시지>
```

푸시 실패 시 git 오류 메시지를 그대로 출력하고, 원인에 따라 아래 안내를 추가한다.

| 원인 | 안내 |
|---|---|
| rejected (non-fast-forward) | "원격에 새 커밋이 있습니다. `git pull --rebase` 후 다시 시도하세요." |
| permission denied | "원격 저장소 접근 권한을 확인하세요." |
| 기타 | git 오류 메시지를 그대로 표시 |

## 주의사항

- `--force` / `--force-with-lease`는 사용자가 명시적으로 요청할 때만 사용한다.
- force push를 `main` / `master`에 요청하는 경우 반드시 이중 확인한다.
