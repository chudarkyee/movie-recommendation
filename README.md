# 오늘의 영화관

오픈소스 그룹과제 8조 · 영화 소개 및 추천 웹사이트

## 주제 선정
| 후보 | 득표 |
| --- | ---: |
| 영화 추천 | 5 |
| D-DAY 카운트 | 0 |
| 취미 공유 | 0 |

최종 선정 주제: 영화 추천

## 팀 규칙
1. 팀회의는 카카오톡 보이스톡으로 진행한다.
2. 매 작업 후 조원에게 검사받는다.
3. 모든 팀원은 본인 계정으로 1회 이상 커밋한다.

## 역할 분담
| 역할 | 담당 업무 |
| --- | --- |
| 기획 (팀장) | 사이트 방향, 요구사항, 일정 및 팀원 간 작업 조율 |
| 콘텐츠 설계 | 영화 선정, 줄거리, 추천 이유, 포스터 출처 및 OTT 링크 (movies.js) |
| HTML | 첫 화면 및 영화 추천 화면 구조 (index.html, movies.html) |
| CSS | 화면 디자인 및 반응형 레이아웃 (style.css) |
| JS | 장르 필터, 영화 카드 표시 및 상호작용 (app.js) |

## 실행
- 배포 사이트: https://chudarkyee.github.io/movie-recommendation/
- 로컬 실행: 저장소를 내려받은 뒤 브라우저에서 index.html을 연다. 별도 설치나 API 키는 필요하지 않다.

## 공동 작업 절차 (제안)
1. 협업 초대를 수락하고 `git clone https://github.com/chudarkyee/movie-recommendation.git`을 실행한다.
2. 작업 전 `git switch main`, `git pull --ff-only origin main`으로 최신 코드를 받는다.
3. 역할별 작업 브랜치를 만든다. 예: `git switch -c feature/add-films`.
4. 담당 파일을 수정하고 직접 실행해 확인한 뒤 `git add movies.js`, `git commit -m "추천 영화 추가"`, `git push -u origin feature/add-films`을 실행한다. (콘텐츠 작업 예시)
5. Pull Request를 열고 조원의 검토를 받는다. 검토 결과를 반영한 뒤 main에 병합한다.
6. 배포된 사이트에서도 변경 사항을 확인한다.

각 팀원이 직접 작업한 내용을 본인 계정으로 커밋하고, 다른 조원의 작업도 검토한다.
