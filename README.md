# SPH In-House Portal

사내 리소스 허브 — 팀에서 자주 사용하는 도구와 링크를 한곳에서 빠르게 접근할 수 있는 내부 포털입니다.

## 링크 추가 방법

링크 데이터는 `public/links.json` 파일 하나로 관리됩니다. **앱을 다시 빌드하지 않아도** 이 파일만 교체하면 변경 사항이 즉시 반영됩니다.

### links.json 구조

```json
{
  "links": [
    {
      "title": "링크 이름",
      "description": "짧은 설명",
      "url": "https://example.com",
      "type": "webpage",
      "category": "개발"
    }
  ]
}
```

### 각 필드 설명

| 필드 | 필수 | 설명 |
|------|------|------|
| `title` | ✅ | 카드에 표시되는 링크 이름 |
| `description` | ✅ | 카드 하단의 짧은 설명 |
| `url` | ✅ | 이동할 URL (새 탭에서 열림) |
| `type` | ✅ | 아이콘 종류 (아래 목록 참고) |
| `category` | ✅ | 카테고리 이름 — **자유롭게 입력 가능** |

> `id`는 입력하지 않아도 됩니다. 앱이 자동으로 생성합니다.

### type 값 목록

아이콘을 정확히 표시하려면 아래 값 중 하나를 사용하세요. 목록에 없는 값을 넣으면 기본 링크 아이콘으로 표시됩니다.

| type | 아이콘 | 사용 예 |
|------|--------|---------|
| `webpage` | 🌐 Globe | 일반 웹사이트, 위키 |
| `github` | GitHub 로고 | GitHub 레포지토리, 조직 |
| `notion` | Notion 로고 | Notion 페이지, DB |
| `drive` | Google Drive 로고 | Google Drive 폴더 |
| `docs` | 📄 FileText | Google Docs, 문서 파일 |
| `slack` | Slack 로고 | Slack 워크스페이스, 채널 |
| `figma` | Figma 로고 | Figma 파일, 프로젝트 |
| `youtube` | YouTube 로고 | YouTube 영상, 채널 |
| `other` | 🔗 Link | 기타 |

### category 자유 입력

`category`는 어떤 문자열이든 사용할 수 있습니다. 입력한 값이 자동으로 카테고리 필터 버튼에 추가됩니다.

```json
{ "category": "개발" }
{ "category": "디자인" }
{ "category": "HR" }
{ "category": "운영" }
{ "category": "나만의 카테고리" }  // 가능
```

### 예시: 새 링크 추가하기

`public/links.json`을 열고 `"links"` 배열 안에 항목을 추가합니다:

```json
{
  "links": [
    {
      "title": "Jira 보드",
      "description": "스프린트 이슈 및 백로그 관리",
      "url": "https://your-org.atlassian.net",
      "type": "webpage",
      "category": "개발"
    }
  ]
}
```

파일을 저장하면 브라우저를 새로 고침했을 때 바로 반영됩니다. 재빌드 불필요.

---

## 개발 환경 설정

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행 (http://localhost:5173)
pnpm dev

# 프로덕션 빌드
pnpm build

# 빌드 결과 미리보기
pnpm preview
```

## 배포

```bash
pnpm build
```

`dist/` 폴더를 사내 서버(Nginx 등)에서 정적 파일로 서빙하면 됩니다.

링크 목록만 변경할 경우 `public/links.json`을 서버의 `dist/links.json`으로 교체하면 되며, 재빌드 및 재배포가 필요하지 않습니다.

---

## Changelog

### v0.0.4 — 2026-04-15
- README에 Changelog 섹션 추가
- 릴리즈 시 Changelog 업데이트 규칙을 CLAUDE.md에 반영

### v0.0.3 — 2026-04-15
- Git Flow CLI(`git flow` 명령어) 사용 방식으로 브랜치 전략 전환
- CLAUDE.md의 git 관련 섹션을 `git flow feature/release/hotfix start/finish` 기반으로 재작성

### v0.0.2 — 2026-04-15
- CLAUDE.md Git Flow 문서 교정: `release/*` 브랜치 제거, rebase & squash merge 방식 명시
- GitHub 원격 저장소에 브랜치 및 태그 최초 푸시 (`git push origin main develop --tags`)

### v0.0.1 — 2026-04-15
- 프로젝트 초기 구성: Vite + React + TypeScript + TanStack Router
- Tailwind CSS 스타일링, Inter 폰트, brand blue `#2563EB`
- `public/links.json` 기반 런타임 링크 로딩 (재빌드 없이 데이터 교체 가능)
- 컴포넌트: Header, CategoryPills, LinkCard, LinkList, LinkTypeIcon
- `id` 자동 생성 (links.json에서 직접 입력 불필요)
- README 링크 관리 가이드 포함
