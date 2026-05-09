# AI Prompt Pro: Master 100

전문가급 AI 프롬프트 엔지니어링 라이브러리 및 강화 도구입니다. 100개 이상의 정선된 비즈니스 프롬프트와 Gemini 2.0 기반의 프롬프트 개선 기능을 제공합니다.

## 🚀 주요 기능
- **프롬프트 강화 도구 (Prompt Improver)**: 사용자의 간단한 입력을 구조화된 전문 프롬프트(Persona, Context, Task, Constraints, Format)로 변환합니다.
- **100선 라이브러리**: 10가지 카테고리(보고서, 마케팅, IT, 법무 등)별 최적의 프롬프트 제공.
- **다국어 지원**: 한국어 및 영어 지원 (UI 및 콘텐츠).
- **다크 테마 디자인**: 고대비 다크 모드와 직관적인 카드 레이아웃.
- **원클릭 복사**: 라이브러리의 모든 프롬프트를 즉시 복사하여 사용 가능.

## 🛠 기술 스택
- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS 4, Motion (Animations)
- **AI Engine**: Google Gemini API (@google/genai)
- **Icons**: Lucide React

## 📦 설치 및 실행
1. 의존성 설치:
   ```bash
   npm install
   ```
2. 환경 변수 설정 (`.env`):
   ```env
   GEMINI_API_KEY=YOUR_GEMINI_API_KEY
   ```
3. 개발 서버 실행:
   ```bash
   npm run dev
   ```

## 📂 프로젝트 구조
- `src/App.tsx`: 메인 UI 및 로직
- `src/prompts.ts`: 100선 프롬프트 데이터셋
- `src/geminiService.ts`: Gemini API 연동 서비스
- `src/index.css`: Tailwind 테마 및 글로벌 스타일

## 📄 라이선스
Apache-2.0
