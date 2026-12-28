# STEP 2. 백엔드 구현 계획

> **기준 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) — `8. 단계별 구현 순서 > STEP 2. 백엔드 구현`
> **목표**: FastAPI 서버, Pydantic 스키마, 수신 대상별 프롬프트, LangChain + Upstage `solar-pro4` 연동 및 API/정적 페이지 라우팅 구현

---

## 1. 사전 조사 결과 (Context7 확인)

- **`langchain-upstage` (`0.7.7`)**:
  - `from langchain_upstage import ChatUpstage` 사용
  - `ChatUpstage(model="solar-pro4")`로 모델 지정, `UPSTAGE_API_KEY` 환경 변수 자동 참조
  - `SystemMessage`, `HumanMessage` (`langchain_core.messages`) 리스트로 `chat.invoke([system_message, human_message])` 호출 후 `response.content` 추출
- **`fastapi` (`0.169.1`)**:
  - `CORSMiddleware`로 CORS 허용
  - `StaticFiles(directory=..., html=True)`를 API 라우트(`/health`, `/api/*`) 등록 이후에 `/` 경로로 마운트하면 `/docs`, `/health`, `/api/convert`와 충돌 없이 `frontend/index.html` 및 정적 리소스 서빙 가능

---

## 2. 세부 구현 파일 계획

### 1) `backend/models/schemas.py`
- `TargetAudience = Literal["boss", "colleague", "client", "team"]`
- `ConvertRequest(BaseModel)`:
  - `text: str` (최소 1자 이상, 공백만 입력된 경우 `422` 유효성 오류 발생)
  - `target_audience: TargetAudience`
- `ConvertResponse(BaseModel)`:
  - `converted_text: str`
  - `target_audience: TargetAudience`
  - `original_text: str`

### 2) `backend/prompts/templates.py`
- 수신 대상 4종(`boss`, `colleague`, `client`, `team`)에 대한 시스템 프롬프트 `PROMPTS` 딕셔너리 정의
- 원문의 핵심 의미는 유지하면서 대상에 맞는 어조로만 변환하고, 불필요한 부연 설명 없이 변환된 메시지 본문만 반환하도록 지시

### 3) `backend/services/tone_converter.py`
- `python-dotenv`의 `load_dotenv()`로 루트 `.env`의 `UPSTAGE_API_KEY` 로드
- `convert_tone(text: str, target_audience: TargetAudience) -> str` 함수 구현
- `ChatUpstage(model="solar-pro4")` 인스턴스 생성 및 `[SystemMessage, HumanMessage]` 호출

### 4) `backend/routers/convert.py`
- `APIRouter()` 생성 및 `@router.post("/convert", response_model=ConvertResponse)` 구현
- `convert_tone` 호출 후 `ConvertResponse` 반환
- 예외 발생 시 내부 민감 정보를 노출하지 않고 `HTTPException(status_code=500, detail="LLM API 호출 중 오류가 발생했습니다.")` 반환

### 5) `backend/main.py`
- `FastAPI(title="업무 말투 변환기 API")` 앱 생성
- `CORSMiddleware` 설정 (`allow_origins=["*"]`, `allow_methods=["*"]`, `allow_headers=["*"]`)
- `GET /health` 엔드포인트 구현 → `{"status": "ok"}` 반환
- `app.include_router(convert.router, prefix="/api")` 등록
- `Path(__file__).resolve().parent.parent / "frontend"` 경로를 `StaticFiles(..., html=True)`로 `/`에 마운트 (실행 위치와 무관하게 동작)

---

## 3. 검증 계획

1. `backend/`에서 `.venv`의 `uvicorn main:app --port 8000` 기동 확인
2. `GET /health` → `200 OK` (`{"status": "ok"}`) 확인
3. `GET /docs` → Swagger UI `200 OK` 확인
4. `POST /api/convert`:
   - 빈 텍스트/미지원 대상 입력 시 `422` 응답 확인
   - 정상 입력(`text`, `target_audience`) 시 `200 OK` 및 `converted_text`, `target_audience`, `original_text` 반환 확인

---

## 4. 문서 최신화 (`AGENTS.md` 규칙 6 준수)

- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md)의 `2. 완료 체크리스트 > 백엔드` 항목(정적 `index.html` 자체는 STEP 3에서 생성되므로 해당 항목 제외 또는 백엔드 라우팅 구현 여부 명시) 및 `8. 단계별 구현 순서 > STEP 2. 백엔드 구현` 완료 체크
- [AGENTS.md](../AGENTS.md)의 현재 프로젝트 구조 최신화
