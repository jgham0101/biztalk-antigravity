# STEP 1. 환경 준비 구현 계획

> **기준 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) — `8. 단계별 구현 순서 > STEP 1. 환경 준비`
> **목표**: 백엔드·프론트엔드 개발을 위한 디렉토리 구조, `.gitignore`, `backend/requirements.txt`, Python 가상환경(`.venv`) 및 의존성 설치 완료

---

## 1. 사전 확인 현황

- **Python 환경**: `Python 3.12.10` 확인 완료 (PRD 요구사항 `3.11+` 충족)
- **GitHub 레포지토리**: `origin` (`https://github.com/jgham0101/biztalk-antigravity.git`) 연결 확인 완료
- **`.env` 파일**: 프로젝트 루트에 이미 존재함 (보안 규칙상 에이전트는 내용을 열람·출력·수정하지 않으며, `UPSTAGE_API_KEY` 설정 여부는 사용자가 직접 확인)
- **Context7 조사 결과**:
  - Upstage 최신 플래그십 모델명 `solar-pro4` 확인 완료 (`ChatUpstage` 클래스와 함께 사용)
  - FastAPI 최신 설치 방식 및 `langchain-upstage` 패키지 구성 확인 완료

---

## 2. 세부 작업 계획

### 1) 디렉토리 구조 생성
PRD 명세에 맞춰 아래 폴더 구조를 생성합니다.
- `backend/`
  - `backend/routers/`
  - `backend/services/`
  - `backend/prompts/`
  - `backend/models/`
- `frontend/`
  - `frontend/css/`
  - `frontend/js/`

### 2) `.gitignore` 보완
현재 `.gitignore`에는 `.env`만 등록되어 있으므로 아래 항목을 추가합니다.
- `.env`
- `.venv/`
- `__pycache__/`
- `*.pyc`
- `.DS_Store`
- `node_modules/`

### 3) `backend/requirements.txt` 작성
아래 필수 패키지와 설치 확인된 최신 안정 버전을 `backend/requirements.txt`에 명시합니다.
- `fastapi==0.169.1`
- `uvicorn==0.58.0`
- `langchain==1.7.1`
- `langchain-upstage==0.7.7`
- `python-dotenv==1.2.5`
- `pydantic==2.14.4`

### 4) Python 가상환경(`.venv`) 생성 및 패키지 설치
- `python -m venv .venv` 명령으로 프로젝트 루트에 가상환경 생성
- `.venv\Scripts\python.exe -m pip install -r backend/requirements.txt` 실행으로 의존성 설치
- 설치된 최신 패키지 버전을 `backend/requirements.txt`에 정확히 반영
- ⚠️ **주의**: `pip install`은 패키지 설치 작업이므로 계획 승인 시 함께 진행 여부를 확인받습니다.

### 5) 문서 최신화 (`AGENTS.md` 규칙 6 준수)
- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md)의 `8. 단계별 구현 순서 > STEP 1. 환경 준비` 완료 체크 표시
- `2. 완료 체크리스트` 중 `.env` 및 `.gitignore` 관련 항목 완료 체크
- 필요 시 [AGENTS.md](../AGENTS.md)의 현재 프로젝트 구조 섹션 최신화

---

## 3. 검증 기준

1. `backend/` 및 `frontend/` 하위 디렉토리가 PRD 구조대로 생성되어 있는지 확인
2. `.gitignore`에 `.env`, `.venv/`, `__pycache__/` 등이 포함되어 있는지 확인
3. `.venv` 가상환경이 생성되고 `fastapi`, `uvicorn`, `langchain`, `langchain-upstage`, `python-dotenv`, `pydantic`가 정상 import 되는지 확인
4. `backend/requirements.txt`에 최신 버전이 명시되어 있는지 확인
