# 오늘의 영화관 (8조)

오픈소스개발과활용 팀 프로젝트 | 영화 소개 및 추천 웹사이트

- **배포 주소:** [오늘의 영화관](https://chudarkyee.github.io/movie-recommendation/)
- **영화 목록:** [영화 추천 페이지](https://chudarkyee.github.io/movie-recommendation/movies.html)
- **저장소:** [GitHub](https://github.com/chudarkyee/movie-recommendation)
- **문서 기준:** 2026년 12월 17일의 main 소스 코드

## 1. 프로젝트 소개

여러 OTT 서비스에 많은 영화가 있지만, 어떤 작품을 볼지 결정하는 과정에서 시간이 소요된다. 장르별 영화 정보와 줄거리, 추천 이유, 평점을 한곳에서 확인하고 해당 OTT 작품 페이지로 이동할 수 있도록 사이트를 기획했다. 팀에서 영화 추천, D-DAY, 취미 공유의 세 가지 주제를 검토했으며, 5:0:0의 투표 결과로 영화 추천을 선정했다.

## 2. 주요 기능 및 페이지 구성

| 기능 | 구현 내용 |
| --- | --- |
| 시작 화면 | 사이트 소개 및 영화 추천 페이지 이동 |
| 영화 목록 | 41편, 11개 장르, 복수 장르 등록 및 장르 선택·좌우 이동 |
| 검색 | 영화 제목 검색 및 최근 검색 기록 최대 5개 관리 |
| 영화 상세 정보 | 포스터, 줄거리, 추천 이유, 감독, 출연진, 국내 개봉·공개일, 러닝타임 |
| 평점 | IMDb 10점 만점 값을 5점 만점 별점으로 환산하여 반 개 단위로 표시 |
| OTT 연결 | Netflix, TVING, Disney+, Watcha 개별 작품 페이지 연결 |
| 찜 목록 | 관심 영화 저장, 삭제, 상세 정보 열기 |
| 랜덤 추천 | 등록 영화 중 최대 3편을 무작위로 추천 |
| 영화 정렬 | 기본순, IMDb 평점 높은순, 국내 개봉·공개일 최신순 및 오래된순, 제목 가나다순 |
| 맞춤 추천 | 검색 및 상세정보 열기 행동에 장르별 점수를 부여하여 최대 3편 중 선호 장르 영화 1편 이상 포함 (기록이 없으면 랜덤 추천) |
| 반응형 화면 | CSS 미디어 쿼리로 모바일 화면에 대응 |

페이지 흐름: `index.html` (소개) → `movies.html` (검색·필터·추천) → 영화 상세 정보 팝업 또는 외부 OTT 페이지.

맞춤 추천은 검색 시 1점, 영화 상세정보를 열 때 2점을 해당 장르에 부여한다. 취향 기록은 현재 브라우저의 localStorage에만 저장하며 추천 팝업에서 초기화할 수 있다. 사용자 영화 제안 접수는 향후 계획이며 현재 구현 기능에 포함하지 않는다.

## 3. 사용 기술과 오픈소스

| 기술 | 사용 목적 |
| --- | --- |
| HTML5 | 페이지 구조, 영화 카드 영역, 상세·추천 팝업 |
| CSS3 | 색상, 레이아웃, 카드 디자인, 반응형 화면 |
| JavaScript | 장르 필터링, 제목 검색, DOM 갱신, 랜덤 추천, 맞춤 추천, 영화 정렬, 찜 목록 |
| localStorage | 현재 브라우저에서 최근 검색 기록, 찜 목록 및 장르 취향 점수 보관 |
| Git / GitHub | 소스 관리, 커밋, 브랜치 및 PR 협업 |
| GitHub Pages | 정적 웹사이트 배포 |
| [Pretendard v1.3.9](https://github.com/orioncactus/pretendard/tree/v1.3.9) | 오픈소스 글꼴 (SIL Open Font License 1.1), jsDelivr CDN으로 로드 |
| [Day.js v1.11.23](https://www.jsdelivr.com/package/npm/dayjs) | MIT 라이선스의 날짜 처리 JavaScript 라이브러리. 국내 개봉·공개일 유효성 검사와 최신순/오래된순 정렬에 사용. CDN 로드 실패 시 내장 Date로 대체 |

### 라이선스 및 외부 자료

팀이 직접 작성한 HTML, CSS, JavaScript 및 자체 문서는 [MIT 라이선스](LICENSE)로 공개한다. Pretendard는 SIL Open Font License 1.1, Day.js는 MIT 라이선스로 각각 제공되며 원 저작물의 라이선스를 따른다. 영화 포스터, 외부 제공 정보, OTT 서비스 상표·콘텐츠 등 제3자 자료에는 프로젝트의 MIT 라이선스가 적용되지 않는다.

외부 이미지와 IMDb 평점·작품 링크, OTT 링크를 이용한다. 각 영화의 포스터 출처와 IMDb ID는 movies.js에 기록되어 있으며, 영화 포스터의 권리는 각 권리자에게 있다. 외부 이미지 링크 및 국내 OTT 제공 상태는 변경될 수 있다. 실시간 평점 조회, 로그인, 사용자 간 동기화는 제공하지 않는다.

## 4. 저장소 구조 및 실행 방법

```text
movie-recommendation/
├── index.html             # 시작 화면
├── movies.html            # 영화 추천 페이지
├── style.css              # 스타일 및 반응형 디자인
├── movies.js              # 영화 데이터 및 검색 함수
├── app.js                 # 화면 동작 및 추천·찜 기능
├── .gitignore             # 운영체제·편집기 임시 파일 제외
├── LICENSE                # 팀 자체 소스 코드의 MIT 라이선스
└── README.md              # 공용 프로젝트 문서
```

배포 주소에 접속하거나 저장소를 복제한 후 `index.html`을 브라우저에서 열면 된다. 별도 빌드, 패키지 설치, API 키가 필요하지 않다. 외부 글꼴, 이미지 및 OTT 페이지에는 인터넷 연결이 필요하다.

```sh
git clone https://github.com/chudarkyee/movie-recommendation.git
cd movie-recommendation
```

## 5. 역할 분담 및 조원별 기여

공개 저장소에서는 개인 실명 대신 GitHub 계정으로 기록한다. 아래 표는 팀 역할 분담과 실제 GitHub 커밋을 바탕으로 정리했다. 5개 계정 모두 각자 최소 한 번 이상 커밋한 기록이 있다.

| 계정 | 역할 및 주요 작업 | 대표 커밋 |
| --- | --- | --- |
| [chudarkyee](https://github.com/chudarkyee) | 기획 및 팀장: 요구사항 정리, 협업 및 배포, 장르 정렬·OTT 정보 보완 | [장르 정렬](https://github.com/chudarkyee/movie-recommendation/commit/6ad65495bfa6f2e0903bc370c162108d60943bf0) |
| [a01051430579-rgb](https://github.com/a01051430579-rgb) | 영화 데이터 기여: 복수 장르 배열 적용 및 장르 구성 (콘텐츠 담당 계정 매칭은 본인 확인 필요) | [복수 장르 데이터 적용](https://github.com/chudarkyee/movie-recommendation/commit/56bee9bfdb88ffa4981c95e44c7be7eba2a63608) |
| [inseoi147-stack](https://github.com/inseoi147-stack) | HTML 및 화면 구성: 초기 화면, 영화 카드 구조 및 버튼 배치 | [영화 소개 문구 정리](https://github.com/chudarkyee/movie-recommendation/commit/7e3db60eb1a34f7449cc41ed6a34d6dc09874821) |
| [minsoo1530](https://github.com/minsoo1530) | CSS 및 웹사이트 디자인: 디자인과 글꼴 설정 | [Pretendard 글꼴 적용](https://github.com/chudarkyee/movie-recommendation/commit/17f99fb9d04fc9ea08dabac8399c9495f1b2a0e8) |
| [Yangjunmo67](https://github.com/Yangjunmo67) | JavaScript 및 사용자 기능: 검색, 찜, 상세정보, 랜덤 추천 | [랜덤 추천 카드 찜하기 추가](https://github.com/chudarkyee/movie-recommendation/commit/0053a4e64e68235fd7da34b17060ed5e380e1dc1) |

## 6. GitHub 활동 및 협업 과정

- [Commit 기록](https://github.com/chudarkyee/movie-recommendation/commits/main/): 2026년 12월 13일 점검 당시 100개 이상 확인. 초기 구축, 장르 구조 개선, 영화 추가, 디자인 및 검색·찜·상세 정보 개선 등 단계별 변경이 남아 있다.
- [Branch 목록](https://github.com/chudarkyee/movie-recommendation/branches): main, docs/team-8-rules, feature/genre-categories, feature/movie-sort-personal-recommendation, fix/release-date-validation, docs/final-readme.
- [PR #1](https://github.com/chudarkyee/movie-recommendation/pull/1): 초기 팀 규칙·역할 분담 정리. 해당 내용은 최신 공용 README에 통합했다.
- [PR #2](https://github.com/chudarkyee/movie-recommendation/pull/2): 장르 선택 메뉴 확대 (병합 완료).
- [PR #4](https://github.com/chudarkyee/movie-recommendation/pull/4): 최종 공용 README, LICENSE 및 .gitignore 정리.
- [PR #6](https://github.com/chudarkyee/movie-recommendation/pull/6): 영화 정렬 및 맞춤 추천 기능 (병합 완료).
- [PR #8](https://github.com/chudarkyee/movie-recommendation/pull/8): Day.js로 날짜 유효성 검사 및 정렬 보완 (병합 완료).
- [Issue #3](https://github.com/chudarkyee/movie-recommendation/issues/3): 공용 README 및 개인별 커밋 기록 보완.
- [Issue #5](https://github.com/chudarkyee/movie-recommendation/issues/5): 영화 정렬 및 맞춤 추천 개발.
- [Issue #7](https://github.com/chudarkyee/movie-recommendation/issues/7): 날짜 유효성 검사 및 오픈소스 라이브러리 적용.
- [Issue #9](https://github.com/chudarkyee/movie-recommendation/issues/9): 최종 제출 전 팀원별 웹사이트·문서 검토 요청.
- 팀회의는 카카오톡 보이스톡을 이용하고 각자 작업 후 상호 검토하며 최소 한 번 이상 커밋하는 것을 원칙으로 정했다. 개인별 PR과 리뷰 기록은 실제 수행한 내역만 기재한다.

### 협업 방법

최신 main 받기 → 담당 작업 Issue 확인 → 브랜치 생성 → 수정 및 테스트 → Commit/Push → PR 작성 → 다른 조원 Review → Merge.

```sh
git switch main
git pull --ff-only origin main
git switch -c feature/my-task
# 담당 파일 수정 및 테스트
git add <수정한-파일>
git commit -m "변경 목적과 내용을 설명"
git push -u origin feature/my-task
```

## 7. 프로젝트 회고 및 남은 점검

초기에는 영화 소개와 장르 필터를 중심으로 개발했다. 이후 검색과 찜 목록, 상세 정보, 추천 화면을 확장하고 영화 정렬과 장르별 취향 점수를 활용한 맞춤 추천을 추가했다. 영화가 여러 장르에 속하는 문제는 배열 구조로 해결했으며 데이터 변경과 화면 동작을 분리해 영화 추가 시 화면 코드를 반복 수정할 필요를 줄였다. 개선 과정에서 직접 main에 반영한 작업이 많았으므로 이후에는 실제 개선 사항을 Issue로 관리하고 브랜치와 PR을 이용한 상호 검토를 보완할 필요가 있다.

- [x] 2026년 12월 17일 GitHub Pages PC 화면에서 41편 표시, 평점순 정렬, 상세정보 열기, 맞춤 추천 및 취향 기록 초기화 확인
- [x] 2026년 12월 17일 최신 배포에서 Day.js 버전 고정 스크립트와 개봉일 최신순·오래된순 화면 동작 확인
- [ ] 실제 스마트폰 화면 및 외부 시청 링크 최종 점검
- [ ] 공용 README의 역할 및 기여 내역을 조원들이 확인하고 PR 검토
- [x] 팀 자체 소스 코드 MIT 라이선스 및 임시 파일용 .gitignore 적용
- [ ] 사용자 영화 추천 접수 등의 후속 기능 검토

이 문서의 기능 설명은 소스 코드 기준이며, 외부 링크의 실시간 정상 동작이나 로그인 후 재생 성공을 보증하지 않는다.
