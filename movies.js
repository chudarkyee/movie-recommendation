const movies = [
  {
    title: "리틀 포레스트", genres: ["드라마"], imdbRating: 7.3, imdbId: "tt6083230",
    releaseYear: 2018, releaseDate: "2018.02.28", runtime: 103, director: "임순례",
    cast: ["김태리", "류준열", "문소리", "진기주"],
    poster: "https://talkimg.imbc.com/TVianUpload/tvian/TViews/image/2018/01/30/2b0ee5b7-93e9-4d22-8024-9b6e110f09f7.jpg",
    posterSource: "https://enews.imbc.com/News/RetrieveNewsInfo/226160",
    streaming: { platform: "Netflix", url: "https://www.netflix.com/kr/title/80990397" },
    summary: "혜원은 도시 생활을 접고 고향으로 돌아와 사계절을 보내며 직접 밥을 짓고 친구들과 다시 만납니다.",
  },
  {
    title: "인터스텔라", genres: ["SF"], imdbRating: 8.7, imdbId: "tt0816692",
    releaseYear: 2014, releaseDate: "2014.11.06", runtime: 169, director: "크리스토퍼 놀란",
    cast: ["매튜 맥커너히", "앤 해서웨이", "제시카 차스테인", "마이클 케인", "케이시 애플렉"],
    poster: "https://assets.gadgets360cdn.com/pricee/assets/product/202304/Interstellar_1681104281.jpg",
    posterSource: "https://www.gadgets360.com/entertainment/interstellar-movie-116771",
    streaming: { platform: "Netflix", url: "https://www.netflix.com/kr/title/70305903" },
    summary: "지구에서 살아가기 어려워지자 전직 조종사 쿠퍼는 가족을 남겨 두고 인류의 새 보금자리를 찾으러 떠납니다.",
  },
  {
    title: "코코", genres: ["애니메이션"], imdbRating: 8.4, imdbId: "tt2380307",
    releaseYear: 2017, releaseDate: "2018.01.11", runtime: 105, director: "리 언크리치",
    cast: ["안소니 곤잘레스", "가엘 가르시아 베르날", "벤자민 브랫"],
    koreanCast: ["문서윤", "이현", "신용우", "전숙경", "김현심"],
    poster: "https://m.media-amazon.com/images/M/MV5BMDIyM2E2NTAtMzlhNy00ZGUxLWI1NjgtZDY5MzhiMDc5NGU3XkEyXkFqcGc%40._V1_.jpg",
    posterSource: "https://www.imdb.com/title/tt2380307/",
    streaming: { platform: "Disney+", url: "https://www.disneyplus.com/ko-kr/browse/entity-ce1ccdca-f468-4960-b67c-026b01ba42ab" },
    summary: "음악가를 꿈꾸는 미겔은 죽은 자들의 세상에서 조상들을 만나 가족이 음악을 금지한 사연을 찾아갑니다.",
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
