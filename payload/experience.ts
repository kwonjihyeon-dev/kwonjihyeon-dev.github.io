import { IExperience } from '../component/experience/IExperience';

const experience: IExperience.Payload = {
  disable: false,
  list: [
    {
      company: '두꺼비세상',
      project: '피터팬의 좋은방 구하기',
      startedAt: '2023-10',
      positions: [
        {
          title: '중개사 전용 대시보드(B2B) 홈 개편 · Next.js SSR/RSC 마이그레이션',
          subtitle:
            '입점 중개사가 등록 · 결제한 매물의 광고 현황과 조회 · 문의 · 찜 실적을 차트로 확인하는 대시보드 홈 화면 전면 개편',
          descriptions: [
            '레거시(Vue/Laravel) 홈 화면을 Next.js로 재구축 → **LCP 3.1s → 1.0s(-68%), TTI 4.9s → 1.0s(-80%), Lighthouse Performance · Accessibility 68 → 97, 페이지 용량 4.8MB → 2.0MB(-58%)** 개선',
            '초기 전송량의 절반 이상을 차지하던 서드파티 스크립트를 정리 — 채널톡 SDK는 idle 시점에, GPT(Google Publisher Tag) 광고는 lazyOnload로 지연시키고 사용되지 않는 네이버 지도 전역 스크립트 제거 · 폰트 woff2 전환',
            '클라이언트에서 JS 부팅 뒤 호출하던 홈 데이터 7개를 서버 컴포넌트에서 병렬 prefetch해 HTML과 함께 전달되도록 변경',
            '홈 진입 시 노출되는 공지 · 마케팅 팝업의 이미지가 LCP 저하 원인 중 하나임을 확인하고, 서버에서 prefetch한 이미지 URL을 preload해 팝업 노출 전에 내려받도록 변경',
          ],
          skill: ['Next.js', 'Tanstack Query', 'Zustand', 'TypeScript', 'Lighthouse', 'chart.js'],
        },
        {
          title: 'HLS 기반 숏폼 영상 피드 신규 구축 및 렌더링 성능 최적화',
          subtitle:
            '모바일웹 매물 상세페이지에서 진입하는 풀스크린 영상 피드 신규 개발 · Amplitude A/B 테스트 연동',
          descriptions: [
            '스와이프 즉시 영상이 재생되어야 하는 숏폼 특성상 앞뒤 영상 1장을 미리 받아두고, 뷰포트 밖에 위치한 영상은 그리지 않도록 처리',
            'Safari에서 스와이프 시 직전 영상이 상단에 걸린 채 멈추는 문제를 Timeline으로 레이어 합성(composite) 단계로 특정해 수정 → **슬라이드 중 화면 정지 165ms → 0, 드래그 중 414ms → 41ms, 레이어 합성 351ms → 64ms**',
            '드래그마다 피드 전체가 리렌더되던 것을 memo로 차단해 **초당 101회 → 9회**, 영상 진행 시간을 알려주는 프로그레스바는 state 대신 DOM 직접 갱신으로 바꿔 **리렌더 없이 처리**',
          ],
          skill: [
            'Next.js',
            'TypeScript',
            'TanStack Query',
            'Jotai',
            'hls.js',
            'Vitest',
            'Amplitude',
          ],
        },
        {
          title: '중개사 매물 광고 전송 화면 마이그레이션 및 E2E · LLM 기반 QA 자동화 구축',
          subtitle:
            '중개사가 매물 광고를 위해 광고 상품을 선택해 내 · 외부 채널로 전송하는 페이지 개편 및 테스트 자동화',
          descriptions: [
            '레거시(PHP/Laravel) 페이지를 Next.js(SSR/RSC)로 이관 → **TTFB 950ms → 200ms(-79%), LCP 3.5s → 2.3s, 용량 4.1MB → 1.7MB(-59%)** 개선',
            '매물 등록 플로우에서 반복되던 운영 CS와 기능 변경 시 기존 동작의 회귀를 막고자, **핵심 플로우(매물 등록 · 광고 전송)를 자동 검증하는 Playwright 기반 E2E QA 자동화 환경을 구축**',
            '코드 변경에 맞춰 직접 테스트를 갱신하지 않으면 검증이 누락되는 문제를 해소하고자, **LLM이 연관 코드의 diff를 분석해 테스트를 갱신 · 추가하고 PR까지 자동으로 생성**하는 파이프라인을 구성',
            '광고 전송 시 사용자가 입력하는 조건들의 조합을 E2E만으로는 모두 검증할 수 없어, **검증 · 전송 로직을 순수 함수로 분리하고 단위 · 통합 테스트(Vitest)를 설계 · 작성**해 정책 변경 시 회귀를 코드 레벨에서 방어',
          ],
          skill: [
            'Next.js',
            'TypeScript',
            'Zustand',
            'AWS Bedrock',
            'Claude Code',
            'Playwright',
            'Vitest',
            'Lighthouse',
          ],
        },
        {
          title: '매물 등록 폼을 정책 데이터 기반 공용 패키지로 구축',
          subtitle:
            '중개사 전용 대시보드(B2B)와 개인회원 PC · 모바일 웹 세 곳이 함께 쓰는 매물 등록 · 수정 폼 패키지 신규 구축',
          descriptions: [
            '매물 유형과 거래 조건에 따라 노출할 항목과 필수로 입력받는 항목이 달라지는 규칙을 화면에 그리는 코드와 분리해서 하나의 데이터로 정의해, **정책이 바뀌어도 그 데이터만 고치면 반영되는 구조**로 설계',
            '화면 컴포넌트는 서비스 · 회원 구분에 의존하지 않고 현재 입력값에 정책을 적용한 결과만 그리게 해, **중개사 전용 대시보드와 개인회원 PC · 모바일 웹이 같은 폼 컴포넌트를 공유**',
            '**입력마다 폼 전체가 리렌더**되던 문제를 react-hook-form useWatch의 구독 범위를 exact 옵션으로 제한하고, 모든 입력 필드가 컨텍스트를 구독하던 구조에서 각자 필요한 값만 selector로 구독하도록 바꿔 값이 바뀐 필드만 다시 그리도록 변경',
          ],
          skill: ['Next.js', 'TypeScript', 'react-hook-form', 'Vitest', 'Turborepo'],
        },
        {
          title: 'WebView · 모바일웹 관심 매물 관리 기능 개발 및 SSR 초기 로드 개선',
          subtitle:
            '사용자의 관심 매물(찜한 방 · 최근 본 방 · 문의한 방)을 한 곳에서 관리하는 기능 개발',
          descriptions: [
            '모바일웹에서는 앱 설치를 유도하고, 관심 매물 관리 화면을 앱 전용 기능으로 새로 개발해 **앱 내 관심 매물 진입 62.59% 증가, 모바일웹 → 앱 설치 전환율 5.69% 증가**에 기여',
            '화면 로드 시까지 평균 3~7초 지연되는 문제를 확인하고 서버 · 클라이언트 Query Key 불일치를 원인으로 진단, Key를 일치시켜 초기 콘텐츠가 즉시 노출되도록 보완',
            'iOS WebView에서 레이아웃 시프트 방지용 Suspense fallback UI가 뜨지 않는 현상을, WebKit 최소 바이트 미달이 원인임을 확인하고 초기 응답 바이트를 보강해 fallback이 즉시 노출되도록 수정',
          ],
          skill: ['Next.js', 'Tanstack Query', 'Zustand', 'TypeScript'],
        },
        {
          title: '디자인 토큰 자동화 파이프라인 및 디자인 시스템 구축',
          subtitle:
            'React/Vue/PHP 6개 프로젝트가 사용하는 디자인 토큰을 Figma 변경만으로 자동 반영되도록 파이프라인 구축',
          descriptions: [
            '6개 프로젝트가 사용하는 토큰 값을 각자 하드코딩 · 개별 관리해 토큰 변경 시 수동 동기화와 불일치가 반복되던 문제를 해결하고자, Figma 토큰을 @tokens-studio/sd-transforms + Style Dictionary로 변환해 환경별 출력물(TailwindCSS, SCSS)을 자동 생성하는 파이프라인 구축',
            'Figma 토큰 변경만으로 6개 프로젝트에 일괄 반영되어, 수동 동기화 작업과 불일치 제거',
            '사내 디자인 시스템 구축 초기부터 참여해 컴포넌트를 개발·유지보수하고, 변경 사항은 Storybook을 통해 디자이너가 검수할 수 있도록 운영',
          ],
          skill: ['GitHub Actions', 'TailwindCSS', 'SCSS', 'Style Dictionary', 'Storybook'],
        },
        {
          title: '서버 드리븐 UI(SDUI) 기반 팝업 시스템 제안 · 구축',
          subtitle: '중개사 전용 대시보드에 노출되는 팝업 작업에 대한 비효율 개선',
          descriptions: [
            '중개사 전용 대시보드에 노출되는 팝업이 매번 기획 → 디자인 → 개발 → 검수 → 배포 과정이 반복되던 문제를 직접 제안해 채택 · 적용',
            '팝업 스키마(노출 조건 · 이미지 · 버튼 · 레이아웃)를 **직접 설계해 서버 개발자와 조율**하고, 클라이언트는 JSON을 컴포넌트 타입별로 동적 렌더되도록 구현',
            '기획파트가 어드민에 입력만으로 팝업을 제어할 수 있게 되어, 긴급 공지 · 마케팅 대응 등을 **배포 단위(1~2일)에서 분 단위로 단축**',
          ],
          skill: ['Next.js', 'Tanstack Query', 'TypeScript'],
        },
        // {
        //   title: '모바일웹 개인회원 매물 광고 퍼널 개선',
        //   subtitle:
        //     '사용자가 매물을 피터팬 · 네이버페이 부동산 · 네이버 카페 등 내 · 외부 채널에 광고할 수 있는 기능',
        //   descriptions: [
        //     '매물 광고 전송 퍼널을 개편해 **네이버 카페 전송 성공률 91.7%, 결제 관련 CS 인입 0건** 달성에 기여',
        //     '개선 과정에서 뒤로가기 · 재방문 시 입력 데이터가 유실되던 문제를, 파편화된 IndexedDB 접근 로직이 원인임을 확인 → IndexedDB 접근을 단일 Class로 캡슐화하고 Vuex store에서만 호출하도록 단일화해 데이터 보존 · 일관성 확보',
        //   ],
        //   skill: ['IndexedDB', 'Vue', 'Vuex'],
        // },
        // {
        // title: 'AI 사주·풍수 매물 분석 (PoC)',
        // subtitle:
        // '생년월일 · 출생시간 · 성별로 사주 오행을 분석해 이용자에게 잘 맞는 매물 · 동네를 추천하는 서비스',
        // descriptions: [
        // 'AI 응답 타이핑 UI를 useRef DOM 직접 조작으로 구현해 리렌더 회피',
        // '검색 API 응답을 chunk로 받아 첫 50건 즉시 노출, 나머지는 IntersectionObserver 점진 렌더링 처리, 검색어 변경 시 AbortController로 이전 요청 취소 처리',
        // '낮은 CTR(0.06%)에 대한 원인을 파악하기 위해 진입 배너 노출 위치에 대한 A/B 테스트를 진행하고 사용자 액션 분석을 위해 "노출 부족 vs 인지 후 미클릭"으로 이벤트 추가 제안 및 측정',
        // ],
        // skill: ['Next.js', 'Tanstack Query', 'Zustand', 'TypeScript'],
        // },
      ],
    },
    {
      company: '리버블',
      project: '오피스너',
      printClassName: 'print-keep-together',
      endedAt: '2023-10',
      startedAt: '2022-07',
      positions: [
        {
          title: 'React 기반 서비스 초기 구조 설계 및 성능 최적화',
          subtitle: '건물 관리 플랫폼 "오피스너" 초기 세팅부터 운영 안정화까지 전담',
          descriptions: [
            'Code Splitting, 외부 스크립트 호출 순서 변경으로 Lighthouse 점수 평균 70점대 → 87점으로 상향시켜 성능 최적화에 기여',
            'GitHub Actions 기반 배포 파이프라인 구성으로 배포 자동화 환경 구축',
          ],
          skill: ['React', 'GitHub Actions', 'Lighthouse'],
        },
        {
          title: 'Data Fetching 병목 현상 개선',
          descriptions: [
            'tanstack-query와 Suspense를 함께 쓰는 환경에서 여러 쿼리를 호출하면 발생하는 waterfall 현상을 확인, 컴포넌트를 원자 단위로 분리하고 개별 Suspense를 적용해 병렬 요청으로 개선',
          ],
          skill: ['React Suspense', 'Tanstack Query'],
        },
      ],
    },
    {
      company: '인천공항운영서비스',
      printClassName: 'print-keep-together',
      startedAt: '2015-07',
      endedAt: '2021-05',
      positions: [
        {
          descriptions: ['인천국제공항 여객 안내 업무 · 자회사 전환 과정에서 소속 회사 2회 변경'],
        },
      ],
    },
  ],
};

export default experience;
