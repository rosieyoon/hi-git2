# CLAUDE.MD

## Goal
비개발자도 한 번에 이해할 수 있는 구조로, **To-do List 웹서비스 MVP**를 구현한다.

이 프로젝트의 목적은 아래 3가지다.

1. 프론트엔드와 백엔드가 분리된 웹서비스의 기본 구조를 경험한다.
2. 실제 배포 가능한 수준의 작은 CRUD 서비스를 만든다.
3. Claude와 대화하며 범위를 통제하는 법을 익힌다.

결과물은 **개인용 To-do 앱**이며, 사용자는 할 일을 추가/수정/완료/삭제할 수 있어야 한다.

---

## Context
이 프로젝트는 **바이브코딩 입문용 MVP**다.  
완성도보다 중요한 것은 아래다.

- 구조가 단순할 것
- Claude가 한 번에 이해할 수 있을 정도로 범위가 작을 것
- Vercel Free 환경에서 무리 없이 배포 가능할 것
- 실제 서비스처럼 보이는 UI를 가질 것

기술 방향은 아래를 따른다.

### Product shape
- 서비스명: 가칭 `Minimal Things-style Todo`
- 성격: **개인용 할 일 관리 웹앱**
- 핵심 사용자: 로그인 없는 1인 사용자
- 핵심 액션:
  - 오늘 할 일 보기
  - 할 일 추가
  - 완료 체크
  - 제목 수정
  - 삭제
  - 상태별 필터 보기

### Frontend
- **Next.js (App Router)**
- **TypeScript**
- **Tailwind CSS**
- UI는 **Things 3에서 영감을 받은 미니멀하고 정돈된 디자인**을 따른다.
- 단, 브랜드 자산/아이콘/문구를 복제하지 말고 **“Things 3 inspired” 수준의 분위기만 참고**한다.

### Backend
- Next.js 내부의 **Route Handlers** 또는 서버 액션을 사용하여 API/서버 로직을 구현한다.
- 최소한 아래 백엔드 책임이 있어야 한다.
  - To-do 목록 조회
  - To-do 생성
  - To-do 수정
  - To-do 완료 상태 변경
  - To-do 삭제

### Database
- DB는 **Neon Serverless Postgres**를 사용한다.
- 이유:
  - Vercel 배포와 궁합이 좋다.
  - Free 플랜으로 MVP 운영이 가능하다.
  - PostgreSQL 기반이라 예제와 자료가 많다.
- ORM은 **Drizzle ORM**을 사용한다.
- 로컬 개발 시에도 같은 스키마를 기준으로 동작하게 한다.

### Data model
`todos` 테이블 하나만 먼저 만든다.

권장 컬럼:
- `id` uuid
- `title` varchar(120)
- `notes` text nullable
- `status` enum or varchar (`todo`, `done`)
- `priority` enum or varchar (`none`, `low`, `medium`)
- `created_at`
- `updated_at`
- `completed_at` nullable

초기 MVP에서는 테이블을 늘리지 않는다.

---

## Constraints
이 프로젝트는 **Claude Pro/Claude Code 사용량을 아끼기 위해 강하게 범위를 제한**한다.

### Scope constraints
반드시 아래 범위를 지킨다.

#### 포함
- 단일 사용자 기준 To-do CRUD
- 리스트 보기
- 상태 필터
- 완료 처리
- 간단한 인라인 수정
- 반응형 레이아웃(모바일/데스크톱 기본 대응)

#### 제외
- 로그인 / 회원가입
- 팀 기능 / 공유
- 드래그 앤 드롭 정렬
- 캘린더 / 반복 일정
- 첨부파일
- 알림
- 태그 시스템
- 검색
- 다크모드
- 복잡한 애니메이션
- 실시간 협업
- 오프라인 동기화
- 다국어 처리
- 테스트 코드 대량 작성
- 디자인 시스템 구축
- 관리자 페이지

### Claude usage constraints
Claude의 컨텍스트와 사용량을 아끼기 위해 아래 원칙을 따른다.

1. **파일 수를 최소화한다.**
   - 가능하면 작은 컴포넌트 수로 해결한다.
   - 처음부터 과도한 폴더 구조를 만들지 않는다.

2. **한 번에 한 단계씩 구현한다.**
   - 1단계: 프로젝트 골격
   - 2단계: DB 스키마
   - 3단계: API
   - 4단계: UI
   - 5단계: 배포 점검

3. **추상화는 늦게 한다.**
   - 재사용성이 불명확한 helper, custom hook, util 분리는 최소화한다.

4. **컴포넌트 수를 제한한다.**
   - 페이지 1개 + 핵심 컴포넌트 3~5개 수준으로 시작한다.

5. **한 번에 큰 리팩터링을 하지 않는다.**
   - 동작하는 MVP를 먼저 만든 뒤 필요한 부분만 수정한다.

### Technical constraints
- Next.js App Router 사용
- TypeScript 사용
- Tailwind CSS 사용
- Drizzle ORM 사용
- Neon Postgres 사용
- API 응답은 단순 JSON 형태
- 에러 처리는 사용자 친화적인 한 줄 메시지 정도로 제한
- 상태관리는 무거운 라이브러리 없이 React state 또는 서버 재검증으로 처리
- 외부 UI 라이브러리는 가능하면 사용하지 않는다

### UX constraints
UI는 아래 감성을 목표로 한다.

- 여백이 넉넉함
- 카드보다 **패널/리스트 중심**
- 지나치게 화려하지 않음
- 텍스트 위계가 분명함
- 체크 완료 시 부드럽지만 짧은 피드백
- 기본 색상은 중성 계열 + 포인트 1색만 사용

### Visual reference rules
- Things 3의 핵심 인상만 참고한다:
  - 부드러운 간격
  - 높은 가독성
  - 차분한 타이포
  - 정돈된 리스트 구조
- 하지만 아래는 하지 않는다:
  - 아이콘/일러스트 복제
  - 문구 복제
  - 화면 구조의 1:1 복제

---

## Build plan
Claude는 아래 순서로 구현한다.

### Step 1. App skeleton
- Next.js 앱 생성
- Tailwind 설정
- 기본 레이아웃 구성
- 메인 화면에 좌측 사이드 영역 + 우측 리스트 영역 배치

### Step 2. Database
- Drizzle 설정
- `todos` 테이블 생성
- 시드 데이터 5개 삽입 가능하게 구성

### Step 3. Backend API
다음 엔드포인트를 만든다.

- `GET /api/todos`
- `POST /api/todos`
- `PATCH /api/todos/:id`
- `DELETE /api/todos/:id`

PATCH 하나로 아래를 처리한다.
- 제목 수정
- notes 수정
- priority 수정
- done/todo 상태 변경

### Step 4. Frontend UI
아래 컴포넌트만 우선 만든다.

- `Sidebar`
  - All
  - Today
  - Completed
- `TodoList`
- `TodoItem`
- `AddTodoForm`
- `EmptyState`

### Step 5. Interaction rules
- Enter로 할 일 추가
- 체크박스로 완료 토글
- 제목 클릭 시 인라인 수정
- 삭제 버튼은 hover 시에만 약하게 표시
- 완료 항목은 아래로 모으거나 Completed 필터에서만 강조

### Step 6. Deploy readiness
- 환경변수 정리
- Neon 연결 확인
- Vercel 배포 가능 상태 확인

---

## Functional requirements

### Core features
1. 사용자는 새 할 일을 추가할 수 있다.
2. 사용자는 할 일 제목을 수정할 수 있다.
3. 사용자는 할 일을 완료 처리할 수 있다.
4. 사용자는 완료를 해제할 수 있다.
5. 사용자는 할 일을 삭제할 수 있다.
6. 사용자는 필터별로 목록을 볼 수 있다.
   - All
   - Today
   - Completed

### Nice-to-have but still allowed
아래는 시간이 남을 때만 추가한다.

- notes 필드 수정
- priority 뱃지 표시
- 생성일 기준 정렬
- 완료 개수 표시

---

## Non-functional requirements
- 첫 화면 로딩이 단순하고 빨라야 한다.
- 서버/클라이언트 역할이 명확해야 한다.
- 코드가 초보자도 읽을 수 있어야 한다.
- 함수명과 파일명은 직관적이어야 한다.
- 주석은 필요한 곳에만 짧게 쓴다.
- 에러 메시지는 간결하게 보여준다.

---

## Folder guidance
Claude는 아래처럼 **작고 설명 가능한 구조**를 유지한다.

- `app/`
  - `page.tsx`
  - `api/todos/...`
- `components/`
  - `sidebar.tsx`
  - `todo-list.tsx`
  - `todo-item.tsx`
  - `add-todo-form.tsx`
- `db/`
  - `schema.ts`
  - `index.ts`
- `lib/`
  - 최소한의 유틸만 허용

폴더를 불필요하게 세분화하지 않는다.

---

## Design direction
디자인 키워드는 아래다.

- calm
- focused
- minimal
- soft spacing
- subtle hierarchy
- premium but simple

### Layout
- 좌측: 작은 내비게이션 패널
- 우측: 오늘의 할 일 리스트
- 최대 너비를 제한해 과하게 넓어지지 않게 한다

### Typography
- 굵기 차이로 위계 표현
- 제목은 선명하게
- 보조 텍스트는 작고 연하게

### Todo row
- 체크박스
- 제목
- 선택적으로 notes/priority
- hover 시 액션 버튼 노출

---

## Implementation rules for Claude
Claude는 아래 원칙을 따라야 한다.

1. 한 번에 전체 시스템을 다 만들려고 하지 말고, **실행 가능한 최소 단위**부터 만든다.
2. 코드 제안 시 **복붙 가능한 완성 코드**를 우선 제공한다.
3. 불필요한 선택지를 많이 주지 말고, 기본안을 하나 정해서 밀고 간다.
4. 라이브러리를 추가할 때는 이유가 명확해야 한다.
5. “나중에 필요할 수도 있는 구조”는 만들지 않는다.
6. MVP 완료 전에는 고급 최적화나 아키텍처 논의를 길게 하지 않는다.

---

## Done when
아래 조건이 모두 충족되면 완료로 본다.

### Product
- 사용자가 브라우저에서 To-do를 추가할 수 있다.
- 체크박스로 완료/미완료 전환이 된다.
- 제목 수정이 된다.
- 삭제가 된다.
- 필터(All / Today / Completed)가 동작한다.

### Frontend
- Things 3에서 영감을 받은 미니멀 UI가 적용되어 있다.
- 모바일/데스크톱에서 기본 사용이 가능하다.
- 빈 상태 화면이 있다.

### Backend
- CRUD API가 모두 동작한다.
- DB와 정상 연결된다.
- 서버 에러 시 앱이 완전히 깨지지 않는다.

### Database
- Neon Postgres에 테이블이 생성된다.
- Vercel 배포 환경변수로 연결 가능하다.

### Delivery quality
- 비개발자가 읽어도 구조를 설명할 수 있다.
- Claude와의 대화가 과도하게 길어지지 않는 수준의 코드량이다.
- MVP 범위를 넘는 기능은 의도적으로 제외되어 있다.

---

## Final instruction to Claude
이 프로젝트에서 가장 중요한 것은 **“작지만 끝까지 동작하는 MVP”**다.

화려한 기능보다,
- 구현 난이도,
- Claude 사용량,
- 설명 가능성,
- 배포 가능성

을 우선하라.

항상 아래 우선순위를 따른다.

1. 동작
2. 단순함
3. 가독성
4. 디자인 완성도
5. 확장성
