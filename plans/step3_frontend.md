# STEP 3. 프론트엔드 구현 계획

> **기준 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) — `8. 단계별 구현 순서 > STEP 3. 프론트엔드 구현`
> **참고 지침**: [AGENTS.md](../AGENTS.md) (`4-3. UI/프론트엔드 지침`), [frontend-design SKILL.md](../.agents/skills/frontend-design/SKILL.md)
> **목표**: 입력 → 수신 대상 선택 → 말투 변환 → 결과 확인 및 복사의 핵심 흐름을 직관적으로 수행할 수 있는 반응형 웹 UI 구현

---

## 1. 구현 파일 및 설계 계획

### 1) `frontend/index.html`
- **시맨틱 HTML5 구조**:
  - 헤더: 서비스 제목(`업무 말투 변환기`) 및 한 줄 안내 문구
  - 수신 대상 선택 영역 (`boss`: 상사 / 임원, `colleague`: 타팀 동료, `client`: 고객 / 외부, `team`: 팀 내 동료) — 단일 선택 버튼 4종 (`data-target`, `aria-pressed`)
  - 원문 입력 영역: `<textarea id="inputText">` + 글자 수 표시 또는 안내 + `[변환하기]` 버튼
  - 상태 안내 영역: 로딩 표시(`로딩 스피너 + 변환 중...`) 및 인라인 오류 메시지 영역(alert 대신 직관적인 화면 내 피드백 제공)
  - 변환 결과 영역: `<textarea id="outputText" readonly>` 및 `[복사하기]` 버튼 (복사 완료 시 버튼 텍스트 일시 피드백)

### 2) `frontend/css/style.css`
- **디자인 방향**: 비즈니스 커뮤니케이션 도구에 어울리는 절제되고 신뢰감 있는 톤(깔끔한 중립 배경 + 명확한 네이비/블루 포인트 컬러, 과도한 장식·애니메이션 배제)
- **레이아웃 및 반응형**: 중앙 정렬 카드형 단일 워크플로우(데스크톱/모바일 대응, 미디어 쿼리 적용)
- **상태 스타일**:
  - 수신 대상 버튼 `.target-btn.active` 선택 상태 명확화
  - 키보드 접근성(`:focus-visible` 아웃라인) 보장
  - 로딩 상태(`.is-loading`) 및 버튼 비활성화(`:disabled`) 스타일

### 3) `frontend/js/app.js`
- **API 엔드포인트 처리**:
  - FastAPI 정적 서빙 및 배포 환경에서는 상대 경로(`/api/convert`) 사용, 로컬 `file://`로 직접 열었을 때만 `http://localhost:8000`으로 fallback
- **핵심 기능**:
  - 수신 대상 4종 버튼 단일 선택 토글 (`active` 클래스 및 `aria-pressed` 동기화)
  - `[변환하기]` 클릭 시 입력값·수신 대상 검증 후 `POST /api/convert` 호출
  - 요청 중 버튼 비활성화 및 로딩 상태 표시 (`setLoading`)
  - 성공 시 `converted_text`를 결과 영역에 출력
  - 실패 시(네트워크 오류 또는 HTTP 422/500) 사용자 친화적인 한국어 오류 메시지 표시
  - `[복사하기]` 클릭 시 `navigator.clipboard.writeText`로 클립보드 복사 및 복사 완료 피드백

---

## 2. 검증 계획

1. 실행 중인 FastAPI 서버(`http://localhost:8000/`) 접속 및 정적 파일(`index.html`, `style.css`, `app.js`) 로드 확인
2. **Playwright**를 이용한 브라우저 E2E 검증:
   - 수신 대상 4종 단일 선택 토글 확인
   - 원문 입력 후 `[변환하기]` 클릭 → 로딩 표시 및 실제 변환 결과 출력 확인
   - `[복사하기]` 클릭 동작 및 브라우저 콘솔/네트워크 오류 없음 확인

---

## 3. 문서 최신화 (`AGENTS.md` 규칙 6 준수)

- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md)의 `2. 완료 체크리스트 > 프론트엔드` 및 `8. 단계별 구현 순서 > STEP 3. 프론트엔드 구현` 완료 체크
- [AGENTS.md](../AGENTS.md)의 현재 프로젝트 구조 최신화
