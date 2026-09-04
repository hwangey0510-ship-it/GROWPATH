# deploy 스킬

사용자가 `/deploy`를 입력하면 빌드·테스트를 거쳐 배포를 실행한다.

## 실행 방법

`/deploy` — 기본 환경(production)에 배포  
`/deploy <환경>` — 지정 환경에 배포 (예: staging, dev)

## 수행 절차

### 1. 사전 확인

아래를 순서대로 확인한다.

- 커밋되지 않은 변경 사항이 있으면 → "커밋되지 않은 변경 사항이 있습니다. 먼저 `/commit`을 실행하세요."를 출력하고 종료한다.
- 원격과 동기화되지 않은 커밋이 있으면 → "푸시되지 않은 커밋이 있습니다. 먼저 `/push`를 실행하세요."를 출력하고 종료한다.

### 2. 배포 환경 결정

인자로 환경이 주어지지 않으면 `production`을 기본값으로 사용한다.

`production` 환경인 경우 사용자에게 확인을 요청한다.

```
⚠️  production 환경에 배포합니다. 계속하시겠습니까? (yes/no)
```

`yes`가 아닌 응답이면 중단한다.

### 3. 프리 배포 단계

프로젝트 루트에서 아래를 순서대로 실행한다. 각 단계가 실패하면 이후 단계를 실행하지 않고 오류를 출력한 뒤 종료한다.

| 순서 | 명령 (존재하는 경우만 실행) | 설명 |
|---|---|---|
| 1 | `npm run lint` 또는 `make lint` | 린트 |
| 2 | `npm test` 또는 `pytest` 또는 `make test` | 테스트 |
| 3 | `npm run build` 또는 `make build` | 빌드 |

명령이 `package.json`, `Makefile`, `pyproject.toml` 등에 정의되지 않은 경우 해당 단계를 건너뛴다.

### 4. 배포 실행

프로젝트 루트의 설정 파일을 확인해 배포 명령을 결정한다.

| 감지 파일 | 배포 명령 |
|---|---|
| `vercel.json` | `vercel --prod` (production) / `vercel` (기타) |
| `netlify.toml` | `netlify deploy --prod` (production) / `netlify deploy` (기타) |
| `fly.toml` | `fly deploy` |
| `Dockerfile` + `docker-compose.yml` | `docker compose up -d --build` |
| `Makefile` (deploy 타겟 있음) | `make deploy ENV=<환경>` |
| `.github/workflows/` | CI/CD 파이프라인을 통해 배포됨을 안내 |
| 감지 실패 | 사용자에게 배포 명령 안내를 요청 |

### 5. 결과 보고

성공 시:

```
✔ 배포 완료 — <환경>
  커밋: <해시>  <메시지>
  시각: <완료 시각>
```

실패 시 오류 로그를 출력하고 원인에 따라 안내를 추가한다.

## 주의사항

- 배포 명령이 자동 감지되지 않으면 `CLAUDE.md`의 "자주 쓰는 명령" 섹션에 배포 명령을 등록하도록 안내한다.
- 환경 변수 파일(`.env.production` 등)이 누락된 경우 경고를 출력한다.
- `--force` 옵션은 사용자가 명시적으로 요청할 때만 사용한다.
