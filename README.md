# 오늘의 영화관

오픈소스개발과활용 팀 프로젝트. 장르별로 영화를 고르고 줄거리와 추천 이유를 읽을 수 있는 웹사이트입니다. 제목과 예시 영화는 팀원들이 함께 변경할 수 있습니다.

## 실행
저장소를 내려받은 뒤 브라우저에서 index.html을 엽니다. 별도 설치나 API 키는 필요하지 않습니다.

## 작업 나누기
| 파일 | 담당할 수 있는 작업 |
| --- | --- |
| index.html | 화면 구조와 장르 선택 메뉴 |
| style.css | 색상, 글꼴, 모바일 화면 |
| movies.js | 제목, 장르, 줄거리, 추천 이유 추가 |
| app.js | 장르 필터와 영화 카드 표시 |

## 팀원 작업 예시
1. 협업 초대를 수락한 뒤 처음 한 번 `git clone https://github.com/chudarkyee/movie-recommendation.git`을 실행하고 프로젝트 폴더로 이동합니다.
2. 작업 시작 전에 `git switch main`, `git pull --ff-only origin main`으로 최신 내용을 받습니다. `git log --oneline -5`로 최근 변경을 확인합니다.
3. 예를 들어 영화 추가 작업은 `git switch -c feature/add-films`으로 브랜치를 만든 뒤 movies.js에서 진행합니다. 동시에 작업할 때는 각자 다른 브랜치 이름을 씁니다.
4. index.html을 열어 장르 선택과 추천 이유 펼치기를 확인합니다. 수정한 파일을 `git add movies.js`로 선택하고 `git commit -m "추천 영화 추가"`, `git push -u origin feature/add-films`를 실행합니다.
5. GitHub에서 해당 브랜치로 Pull Request를 열면 팀원이 바뀐 내용을 확인하고 main에 합칠 수 있습니다.
