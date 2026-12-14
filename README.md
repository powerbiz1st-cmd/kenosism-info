# kenosism.com

Kenosism 회사 소개 홈페이지. Vite + React + TypeScript + Tailwind CSS (shadcn 구조).

## 개발 (Docker)

```bash
docker compose up web          # http://localhost:5173 (핫 리로드)
docker compose run --rm web npm install <패키지>   # 패키지 추가
docker compose --profile prod up --build preview  # 빌드 결과 확인: http://localhost:8080
```

## 구조

- `index.html`, `privacy.html`, `terms.html` – 페이지별 진입점 (URL 유지)
- `src/pages/` – 홈, 개인정보처리방침, 이용약관
- `src/components/ui/orbit-cards-hero.tsx` – 메인 히어로 (21st.dev Orbit Cards Hero 기반)
- `src/components/brand/` – Kenosism 로고 (SVG)
- `public/` – CNAME, 파비콘, 로고 SVG

## 배포

`.github/workflows/deploy.yml`이 빌드 후 GitHub Pages에 배포합니다.
저장소 Settings → Pages → Source를 **GitHub Actions**로 설정해야 합니다.
