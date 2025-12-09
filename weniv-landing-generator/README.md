# 위니브 랜딩페이지 생성기

> 사용자가 입력한 강의/전자책 정보를 바탕으로 AI가 마케팅 카피와 이미지를 생성하고, 위니브 디자인 시스템이 적용된 HTML 랜딩페이지를 자동으로 만들어주는 도구

---

## 🎯 프로젝트 개요

### 핵심 기능
- **입력**: 강의/전자책 기본 정보 (제목, 대상, 커리큘럼, 강사 소개 등)
- **AI 생성**: 
  - 텍스트: Gemini 2.0 Flash → 마케팅 카피
  - 이미지: Nano Banana (Gemini 2.0 Flash Image) → 섹션별 이미지
- **출력**: 위니브 디자인 시스템 적용된 HTML 코드

### 타겟 플랫폼
- 위니버시티 (VOD 강의)
- 위니북스 (전자책)

---

## 🎨 디자인 시스템

### 컬러
```css
--primary: #2E6FF2;
--primary-dark: #3075FF;
--background: #FFFFFF;
--surface: #F3F5FA;
--border: #E8EAED;
--text-primary: #121314;
--text-secondary: #47494D;
--text-tertiary: #8D9299;
```

### 폰트
```css
font-family: 'Pretendard', -apple-system, sans-serif;
```

### 레이아웃 원칙
- 화이트 배경 통일 (배경색 전환 없음)
- 섹션 구분: 1px solid #E8EAED
- 섹션 패딩: 120px (상하)
- 콘텐츠 최대 폭: 700px ~ 900px
- 이모지, 그라데이션 금지

---

## 📄 랜딩페이지 섹션 구조

| # | 섹션 | 필수 | 설명 |
|---|------|------|------|
| 1 | Hero | ✓ | 헤드라인 + 서브카피 + 가격 + 이미지 |
| 2 | Social Proof | ✓ | 숫자 강조 (수강생, 만족도, 완주율) |
| 3 | 3가지 변화 | ✓ | 수강 후 달라지는 점 |
| 4 | 결과물 쇼케이스 | 선택 | 실습 결과물 2개 |
| 5 | Target | ✓ | 이런 분께 추천 |
| 6 | 핵심 스킬 | ✓ | 배우는 내용 4가지 + 이미지 |
| 7 | 강사 소개 | ✓ | 프로필 + 경력 태그 + 인용구 |
| 8 | 커리큘럼 | ✓ | 주차별/섹션별 구성 |
| 9 | 가격 | ✓ | 금액 + 포함 내용 + CTA |
| 10 | FAQ | 선택 | 자주 묻는 질문 |
| 11 | Final CTA | ✓ | 마지막 행동 유도 |

---

## 🛠️ 기술 스택

```
Frontend: React (Vite)
AI: Gemini API
  - 텍스트: gemini-2.0-flash
  - 이미지: gemini-2.0-flash-exp-image-generation
Styling: Inline CSS (위니브 디자인 시스템)
```

---

## 📁 프로젝트 구조

```
weniv-landing-generator/
├── README.md
├── package.json
├── vite.config.js
├── index.html
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── config/
│   │   └── designSystem.js      # 디자인 시스템 변수
│   ├── components/
│   │   ├── Generator/
│   │   │   ├── StepIndicator.jsx
│   │   │   ├── Step1ApiKey.jsx
│   │   │   ├── Step2Form.jsx
│   │   │   └── Step3Result.jsx
│   │   └── Landing/
│   │       ├── HeroSection.jsx
│   │       ├── StatsSection.jsx
│   │       ├── ChangesSection.jsx
│   │       ├── TargetSection.jsx
│   │       ├── SkillsSection.jsx
│   │       ├── InstructorSection.jsx
│   │       ├── CurriculumSection.jsx
│   │       ├── PriceSection.jsx
│   │       ├── FaqSection.jsx
│   │       └── CtaSection.jsx
│   ├── services/
│   │   └── geminiApi.js          # Gemini API 호출
│   ├── prompts/
│   │   └── copywritingPrompt.js  # 카피라이팅 프롬프트
│   └── utils/
│       └── htmlGenerator.js      # HTML 코드 생성
```

---

## 🚀 설치 및 실행

```bash
# 1. 프로젝트 생성
npm create vite@latest weniv-landing-generator -- --template react
cd weniv-landing-generator

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행
npm run dev
```

---

## 🔑 Gemini API 설정

1. [Google AI Studio](https://aistudio.google.com/apikey) 접속
2. API 키 발급 (무료)
3. 앱에서 API 키 입력

---

## 📝 AI 프롬프트

### 카피라이팅 프롬프트 (copywritingPrompt.js 참고)
- 입력: 강의 정보 (제목, 대상, 커리큘럼 등)
- 출력: JSON 형식의 마케팅 카피

### 이미지 생성 프롬프트
- 스타일: Modern, minimal, tech-focused, no text overlay
- 용도별 프롬프트 자동 생성

---

## 📌 참고 레퍼런스

- [스파르타코딩클럽](https://spartaclub.kr/) - 깔끔한 UI/UX, 화이트 베이스
- [콜로소](https://coloso.co.kr/) - 강사 경력 태그, 결과물 쇼케이스

---

## 🔜 추후 개선 사항

- [ ] 전자책 템플릿 추가
- [ ] 섹션 순서 커스터마이징
- [ ] 다크모드 지원
- [ ] 노션/티스토리 포맷 내보내기
