const movies = [
  {
    title: "리틀 포레스트", genres: ["드라마"], imdbRating: 7.3, imdbId: "tt6083230",
    poster: "https://talkimg.imbc.com/TVianUpload/tvian/TViews/image/2018/01/30/2b0ee5b7-93e9-4d22-8024-9b6e110f09f7.jpg",
    posterSource: "https://enews.imbc.com/News/RetrieveNewsInfo/226160",
    streaming: { platform: "Netflix", url: "https://www.netflix.com/kr/title/80990397" },
    summary: "혜원은 도시 생활을 접고 고향으로 돌아와 사계절을 보내며 직접 밥을 짓고 친구들과 다시 만납니다.",
    reason: "음식이 완성되는 과정을 천천히 보며 쉬어 가고 싶은 날에 어울립니다."
  },
  {
    title: "인터스텔라", genres: ["SF"], imdbRating: 8.7, imdbId: "tt0816692",
    poster: "https://assets.gadgets360cdn.com/pricee/assets/product/202304/Interstellar_1681104281.jpg",
    posterSource: "https://www.gadgets360.com/entertainment/interstellar-movie-116771",
    streaming: { platform: "Netflix", url: "https://www.netflix.com/kr/title/70305903" },
    summary: "지구에서 살아가기 어려워지자 전직 조종사 쿠퍼는 가족을 남겨 두고 인류의 새 보금자리를 찾으러 떠납니다.",
    reason: "우주 탐사의 규모와 시간의 차이가 가족에게 미치는 영향을 함께 다룬 이야기를 좋아한다면 추천합니다."
  },
  {
    title: "코코", genres: ["애니메이션"], imdbRating: 8.4, imdbId: "tt2380307",
    poster: "https://m.media-amazon.com/images/M/MV5BMDIyM2E2NTAtMzlhNy00ZGUxLWI1NjgtZDY5MzhiMDc5NGU3XkEyXkFqcGc%40._V1_.jpg",
    posterSource: "https://www.imdb.com/title/tt2380307/",
    streaming: { platform: "Disney+", url: "https://www.disneyplus.com/ko-kr/browse/entity-ce1ccdca-f468-4960-b67c-026b01ba42ab" },
    summary: "음악가를 꿈꾸는 미겔은 죽은 자들의 세상에서 조상들을 만나 가족이 음악을 금지한 사연을 찾아갑니다.",
    reason: "노래 속에 이야기의 단서가 담긴 영화를 좋아하는 분께 어울립니다."
  }
];

// 영화 제목만 검색합니다. 장르, 줄거리, 추천 이유는 검색 대상에서 제외합니다.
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
