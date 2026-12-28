# Swagger UI API 테스트 결과 보고서

- **테스트 일시**: 2026-12-28 16:40 ~ 16:41 (KST)
- **테스트 대상 URL**: `http://localhost:8000/docs`
- **테스트 도구**: Playwright (Chromium Headless)
- **대상 서버**: FastAPI (`업무 말투 변환기 API`, OAS 3.1)

---

## 1. 테스트 요약

| 번호 | 엔드포인트 | 메서드 | 요청 내용 | 응답 코드 | 결과 |
|---|---|---|---|---|---|
| 1 | `/health` | `GET` | 파라미터 없음 | `200 OK` | PASS |
| 2 | `/api/convert` | `POST` | `text`: `"내일까지 보고서 제출 어려울 것 같음"`, `target_audience`: `"boss"` | `200 OK` | PASS |

---

## 2. 상세 테스트 결과

### 2-1. `GET /health`

- **요청 URL**: `http://localhost:8000/health`
- **응답 상태 코드**: `200`
- **응답 본문**:
  ```json
  {
    "status": "ok"
  }
  ```
- **응답 헤더**: `content-type: application/json`, `server: uvicorn`
- **화면 캡처**:

![GET /health 테스트 결과](./swagger_health-2026-12-28T07-40-41-926Z.png)

---

### 2-2. `POST /api/convert`

- **요청 URL**: `http://localhost:8000/api/convert`
- **요청 본문**:
  ```json
  {
    "text": "내일까지 보고서 제출 어려울 것 같음",
    "target_audience": "boss"
  }
  ```
- **응답 상태 코드**: `200`
- **응답 본문**:
  ```json
  {
    "converted_text": "내일 보고서 제출이 다소 어려울 것 같습니다. 현재 작업 진행에 예상보다 시간이 더 소요되어 제출 기한을 맞추기 위해 최선을 다하고 있으나, 예정대로 완료하지 못할 가능성이 있을 것 같아 미리 말씀드립니다. 불편을 드려 죄송합니다.",
    "target_audience": "boss",
    "original_text": "내일까지 보고서 제출 어려울 것 같음"
  }
  ```
- **응답 헤더**: `access-control-allow-origin: *`, `content-type: application/json`, `server: uvicorn`
- **화면 캡처**:

![POST /api/convert 테스트 결과](./swagger_convert-2026-12-28T07-41-12-232Z.png)

---

## 3. 종합 결론

- Swagger UI(`/docs`)에서 `GET /health` 및 `POST /api/convert` 엔드포인트 모두 정상적으로 실행되며, Upstage `solar-pro4` 모델 연동 응답 및 CORS 헤더(`access-control-allow-origin: *`)가 정상 동작함을 확인했습니다.
