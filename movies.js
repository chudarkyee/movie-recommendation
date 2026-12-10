// 실제 포스터가 등록되기 전까지 사용하는 공통 안내 이미지입니다.
const pendingPoster = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="#ede5d6"/><rect x="55" y="78" width="90" height="62" rx="6" fill="none" stroke="#9b8877" stroke-width="3"/><path d="M55 98h90M68 78l15 20m16-20 15 20m16-20 15 20" fill="none" stroke="#9b8877" stroke-width="3"/><text x="100" y="175" font-size="15" text-anchor="middle" fill="#76594d">포스터 준비 중</text><text x="100" y="198" font-size="12" text-anchor="middle" fill="#76594d">상세정보</text></svg>');

const movies = [
  {
    title: "리틀 포레스트", genres: ["드라마"], imdbRating: 7.3, imdbId: "tt6083230",
    releaseYear: 2018, releaseDate: "2018.02.28", runtime: 103, director: "임순례",
    cast: ["김태리", "류준열", "문소리", "진기주"],
    poster: "https://talkimg.imbc.com/TVianUpload/tvian/TViews/image/2018/01/30/2b0ee5b7-93e9-4d22-8024-9b6e110f09f7.jpg",
    posterSource: "https://enews.imbc.com/News/RetrieveNewsInfo/226160",
    streaming: { platform: "Netflix", url: "https://www.netflix.com/kr/title/80990397" },
    summary: "혜원은 도시 생활을 접고 고향으로 돌아와 사계절을 보내며 직접 밥을 짓고 친구들과 다시 만난다.",
    recommendationReason: "바쁜 일상에서 잠시 벗어나 자연의 흐름과 소소한 생활의 가치를 느끼게 하는 영화입니다. 음식과 계절을 아름답게 담아내며, 잔잔한 분위기 속에서 자신을 돌아보고 싶을 때 잘 어울립니다.",
  },
  {
    title: "인터스텔라", genres: ["SF"], imdbRating: 8.7, imdbId: "tt0816692",
    releaseYear: 2014, releaseDate: "2014.11.06", runtime: 169, director: "크리스토퍼 놀란",
    cast: ["매튜 맥커너히", "앤 해서웨이", "제시카 차스테인", "마이클 케인", "케이시 애플렉"],
    poster: "https://assets.gadgets360cdn.com/pricee/assets/product/202304/Interstellar_1681104281.jpg",
    posterSource: "https://www.gadgets360.com/entertainment/interstellar-movie-116771",
    streaming: { platform: "Netflix", url: "https://www.netflix.com/kr/title/70305903" },
    summary: "지구에서 살아가기 어려워지자 전직 조종사 쿠퍼는 가족을 남겨 두고 인류의 새 보금자리를 찾으러 떠난다.",
    recommendationReason: "우주 탐사와 상대성이론을 소재로 한 거대한 SF 서사에 가족애와 인류의 미래라는 주제를 결합했습니다. 과학적 상상력과 감정적인 이야기를 함께 즐기고 싶은 관객에게 추천합니다.",
  },
  {
    title: "코코", genres: ["애니메이션"], imdbRating: 8.4, imdbId: "tt2380307",
    releaseYear: 2017, releaseDate: "2018.01.11", runtime: 105, director: "리 언크리치",
    cast: ["안소니 곤잘레스", "가엘 가르시아 베르날", "벤자민 브랫"],
    koreanCast: ["문서윤", "이현", "신용우", "전숙경", "김현심"],
    poster: "https://m.media-amazon.com/images/M/MV5BMDIyM2E2NTAtMzlhNy00ZGUxLWI1NjgtZDY5MzhiMDc5NGU3XkEyXkFqcGc%40._V1_.jpg",
    posterSource: "https://www.imdb.com/title/tt2380307/",
    streaming: { platform: "Disney+", url: "https://www.disneyplus.com/ko-kr/browse/entity-ce1ccdca-f468-4960-b67c-026b01ba42ab" },
    summary: "음악가를 꿈꾸는 미겔은 죽은 자들의 세상에서 조상들을 만나 가족이 음악을 금지한 사연을 찾아간다.",
    recommendationReason: "멕시코의 전통과 음악을 화려한 애니메이션으로 풀어내면서, 가족의 기억과 서로를 이해하는 마음을 따뜻하게 전합니다. 유쾌한 모험과 깊은 여운을 모두 원하는 관객에게 잘 맞습니다.",
  },
  {
    title: "남한산성", genres: ["역사","전쟁","액션"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "명량", genres: ["역사","전쟁","액션"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "택시운전사", genres: ["역사"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "그녀", genres: ["SF","로맨스"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "어벤져스", genres: ["SF","액션"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "인셉션", genres: ["SF","액션","공포/스릴러"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "매트릭스", genres: ["SF","액션"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "센과 치히로의 행방불명", genres: ["애니메이션"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "너의 이름은.", genres: ["애니메이션","로맨스"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "하울의 움직이는 성", genres: ["애니메이션","로맨스"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "인사이드 아웃", genres: ["애니메이션","코미디"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "쿵푸팬더", genres: ["애니메이션","액션","코미디"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "덩케르크", genres: ["전쟁","역사","액션"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "인천상륙작전", genres: ["전쟁","역사","액션"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "1917", genres: ["전쟁","역사","액션"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "태극기 휘날리며", genres: ["전쟁","역사","액션"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "쇼생크 탈출", genres: ["범죄"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "어느 가족", genres: ["범죄"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "곡성", genres: ["공포/스릴러","미스터리"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "겟 아웃", genres: ["공포/스릴러","미스터리"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "유전", genres: ["공포/스릴러","미스터리"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "나의 문어 선생님", genres: ["다큐멘터리"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "프리 솔로", genres: ["다큐멘터리"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "님아, 그 강을 건너지 마오", genres: ["다큐멘터리","로맨스"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "타이타닉", genres: ["로맨스","역사"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "비포 선라이즈", genres: ["로맨스"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "이터널 선샤인", genres: ["로맨스","SF"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "메멘토", genres: ["미스터리","공포/스릴러"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "나이브스 아웃", genres: ["미스터리","범죄","코미디","공포/스릴러"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "헤어질 결심", genres: ["미스터리","로맨스","범죄","공포/스릴러"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "범죄도시", genres: ["범죄","액션","공포/스릴러"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "살인의 추억", genres: ["범죄","미스터리","공포/스릴러"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "신세계", genres: ["범죄","공포/스릴러"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "매드맥스: 분노의 도로", genres: ["액션","SF"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "존 윅", genres: ["액션","범죄","공포/스릴러"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "베테랑", genres: ["액션","범죄","코미디"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "극한직업", genres: ["코미디","액션","범죄"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "그랜드 부다페스트 호텔", genres: ["코미디","범죄"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  },
  {
    title: "세 얼간이", genres: ["코미디","로맨스"],
    poster: pendingPoster,
    summary: "영화 소개를 준비하고 있습니다.",
    recommendationReason: "추천 이유를 준비하고 있습니다."
  }
];

// 영화 제목만 검색합니다. 장르와 줄거리는 검색 대상에서 제외합니다.
function searchMovies(query = "", selectedGenre = "") {
  const keyword = query.trim().toLocaleLowerCase("ko-KR");

  return movies.filter(movie => {
    const matchesGenre = !selectedGenre || movie.genres.includes(selectedGenre);
    const searchableText = [movie.title]
      .join(" ")
      .toLocaleLowerCase("ko-KR");
    const matchesQuery = !keyword || searchableText.includes(keyword);

    return matchesGenre && matchesQuery;
  });
}
