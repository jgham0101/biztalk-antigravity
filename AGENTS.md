# AGENTS.md — 업무 말투 변환기 (`biztalk_antigravity`)

이 문서는 **업무 말투 변환기** 프로젝트 개발 시 Antigravity 에이전트가 참고해야 할 프로젝트 개요, 현재 구조, 기술 스택 및 작업 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: 업무 말투 변환기 (`biztalk_antigravity`)
- **형태**: One Day 바이브 코딩(Vibe Coding) 실습 프로젝트
- **목적**: 사용자가 전달하고 싶은 내용을 편하게 입력하면, 수신 대상에 맞는 적절한 비즈니스 어조로 자동 변환해 주는 웹 서비스 구현
- **핵심 기능**:
  - 텍스트 입력 및 수신 대상 4종 선택 (`boss`, `colleague`, `client`, `team`)
  - FastAPI + LangChain + Upstage Solar 모델을 통한 말투 변환 (`POST /api/convert`)
  - 변환 결과 화면 출력, 로딩 상태 표시, 클립보드 복사
  - Health Check (`GET /health`), 정적 페이지(`index.html`) 서빙, Swagger UI (`/docs`) 제공
- **제외 범위 (구현하지 않을 기능)**:
  - 로그인 / 회원 기능
  - 변환 이력 저장 (DB 연동)
  - 과도한 디자인 고도화 및 복잡한 에러 재시도 로직

---

## 2. 현재 폴더 구조 및 목표 구조

### 현재 존재하는 파일
```text
biztalk_antigravity/
├── .agents/
│   ├── mcp_config.json                 # MCP 서버 설정 (github, context7, playwright)
│   └── skills/
│       ├── frontend-design/SKILL.md    # UI/디자인 가이드 스킬
│       └── karpathy-guidelines/SKILL.md# 코딩 행동 지침 스킬
├── .env                                # 환경 변수 파일 (절대 열람/출력/커밋 금지)
├── .gitignore                          # 현재 .env만 등록됨 (추후 보완 필요)
├── PRD_업무말투변환기.md               # 상세 요구사항, API 명세, 체크리스트, 구현 순서
└── 개요서_업무말투변환기.md            # 프로그램 목적 및 전체 흐름 요약
```

### 구현 목표 디렉토리 구조 (`PRD_업무말투변환기.md` 기준)
```text
biztalk_antigravity/
├── .venv/                              # Python 가상환경
├── backend/
│   ├── main.py                         # FastAPI 앱, CORS, 정적 파일 라우팅
│   ├── routers/
│   │   └── convert.py                  # /api/convert 라우터
│   ├── services/
│   │   └── tone_converter.py           # LangChain + Upstage Solar 연동
│   ├── prompts/
│   │   └── templates.py                # 수신 대상별 시스템 프롬프트
│   ├── models/
│   │   └── schemas.py                  # Pydantic 요청/응답 스키마
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── .env
├── .gitignore
├── AGENTS.md
├── PRD_업무말투변환기.md
└── 개요서_업무말투변환기.md
```

---

## 3. 기술 스택 및 API 명세 요약

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+, 프레임워크 없음)
- **Backend**: Python 3.11+, FastAPI, Uvicorn, Pydantic
- **AI 연동**: `langchain`, `langchain-upstage`, `python-dotenv`
- **AI 모델**: Upstage Solar-Pro4 (`개요서` 일부에 `Solar-Pro3` 표기가 혼용되어 있으나, `PRD` 기준 `Solar-Pro4` 사용 및 구현 전 공식 모델명 확인 필수)
- **배포**: GitHub + Vercel
- **핵심 API**:
  - `GET /health` → `{"status": "ok"}`
  - `POST /api/convert`
    - 요청: `{"text": string, "target_audience": "boss" | "colleague" | "client" | "team"}`
    - 응답(200): `{"converted_text": string, "target_audience": string, "original_text": string}`
    - 오류: `422` (유효성 검증 실패), `500` (LLM API 호출 오류)

---

## 4. Antigravity 필수 준수 규칙

### 4-1. 바이브 코딩 3원칙 (`PRD_업무말투변환기.md`)
1. **완료 기준 우선**: PRD의 완료 체크리스트 범위 내에서만 구현합니다. 요청하지 않은 기능(로그인, DB 등)을 임의로 추가하지 않습니다.
2. **조사 먼저, 구현 나중**: `langchain-upstage`, `ChatUpstage`, Upstage 모델명, 패키지 최신 버전 등은 코드를 작성하기 전에 `context7` MCP 또는 공식 문서를 먼저 조회해 검증합니다.
3. **버그는 분석 먼저, 수정 나중**: 에러 발생 시 임의로 코드를 고치지 말고, 발생 원인을 먼저 설명한 뒤 수정 방향을 합의하고 반영합니다.

### 4-2. 코딩 및 설계 지침 (`karpathy-guidelines` & `frontend-design`)
- **단순성 우선**: 문제를 해결하는 최소한의 명확한 코드를 작성하고, 불필요한 추상화나 과도한 설정을 피합니다.
- **최소 변경(Surgical Changes)**: 요청된 범위와 직접 관련된 파일·코드만 수정하며, 기존 문서나 무관한 코드를 임의로 변경하지 않습니다.
- **모호함 사전 확인**: 요구사항이 불명확하거나 문서 간 차이(예: 모델명 표기, Vercel 프론트/백엔드 라우팅 방식 등)가 있으면 추측하지 말고 사용자에게 먼저 확인합니다.
- **프론트엔드 작업**: `.agents/skills/frontend-design/SKILL.md`를 참고하되, PRD의 "핵심 기능 우선, 과도한 디자인 고도화 제외" 원칙과 균형을 맞춥니다.

### 4-3. 보안 및 환경 관리
- **`.env` 절대 보호**: `.env` 파일의 내용을 읽거나, 터미널에 출력하거나, 수정·커밋하지 않습니다.
- **`.gitignore` 보완**: 현재 `.gitignore`에는 `.env`만 포함되어 있으므로, 구현 단계에서 `__pycache__/`, `*.pyc`, `.venv/`, `.DS_Store`, `node_modules/` 추가를 제안하고 반영합니다.
- **사전 승인**: 패키지 설치(`pip install`), 가상환경 생성, Git 커밋/푸시, 외부 네트워크 요청 등 중요 변경 작업 전에는 반드시 사용자에게 확인을 받습니다.

### 4-4. MCP 도구 및 검증 활용 (`.agents/mcp_config.json`)
- **`context7`**: `fastapi`, `langchain`, `langchain-upstage`, `pydantic` 최신 문서 및 API 사용법 확인 시 사용합니다.
- **`playwright`**: 백엔드/프론트엔드 구현 후 브라우저 렌더링, 버튼 동작, API 연동 E2E 검증 시 사용합니다.
- **`github`**: 레포지토리 확인 및 연동 시 사용하되, 사용자 승인 없이 커밋/푸시하지 않습니다.

### 4-5. 언어 및 진행 방식
- 모든 설명, 계획, 검증 결과 보고는 **한국어**로 작성합니다.
- 다중 파일 생성 또는 5단계 이상의 작업 시작 전에는 구현 계획(Plan)을 먼저 공유하고 승인을 받은 뒤 진행합니다.
- 구현 완료 후에는 로컬 서버 실행(`uvicorn main:app --reload --port 8000`), `/health`, `/docs`, `/api/convert` 및 프론트엔드 동작을 실제로 검증하고 결과를 보고합니다.
