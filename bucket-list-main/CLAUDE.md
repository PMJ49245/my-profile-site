# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the Project

빌드 과정 없음. 다음 방법 중 하나로 실행:

```bash
# Python 로컬 서버 (권장)
python -m http.server 8000
# → http://localhost:8000 접속

# 또는 index.html을 브라우저에서 직접 열기
```

## Architecture

두 개의 JS 파일이 명확한 레이어로 분리되어 있으며 스크립트 태그로 순서대로 로드됨:

1. **`js/storage.js`** — 데이터 레이어. `BucketStorage` 싱글톤 객체 (객체 리터럴 패턴). 모든 읽기/쓰기 작업이 `localStorage` 키 `'bucketList'`를 직접 거침. 매 호출마다 `load()` → 변환 → `save()` 패턴을 사용하므로 인메모리 상태 없음.

2. **`js/app.js`** — UI 레이어. `BucketListApp` 클래스. 전역 변수 `app`에 인스턴스를 저장하며, 동적으로 생성된 HTML의 인라인 `onclick` 핸들러(`app.handleToggle()`, `app.openEditModal()`, `app.handleDelete()`)가 이 전역 변수를 참조함.

렌더링 흐름: 상태 변경 → `BucketStorage` 메서드 호출 → `this.render()` 호출 → `updateStats()` + `bucketListContainer.innerHTML` 전체 교체.

## Key Patterns

- **전역 `app` 변수 의존**: `createBucketItemHTML()`에서 생성되는 모든 인라인 이벤트 핸들러는 전역 `app` 객체를 참조. 이 변수명을 변경하면 동적 항목의 버튼이 모두 작동 불가.
- **모달 표시**: Tailwind의 `hidden`/`flex` 클래스를 토글하여 수정 모달 제어. `editingId`는 현재 수정 중인 항목 ID를 추적.
- **필터 상태**: `this.currentFilter`에 `'all'` | `'active'` | `'completed'` 값을 보관. `BucketStorage.getFilteredList()`에 전달.
- **XSS 방지**: `escapeHtml()`은 `div.textContent`를 통해 이스케이프 처리. 단, `openEditModal`의 `onclick` 속성 내 작은따옴표 이스케이프는 별도로 처리됨.

## Data Schema

```javascript
// localStorage key: 'bucketList' (JSON 배열)
{
  id: String,          // Date.now().toString()
  title: String,
  completed: Boolean,
  createdAt: String,   // ISO 8601
  completedAt: String | null
}
```

새 항목은 배열 맨 앞에 추가됨(`unshift`).
