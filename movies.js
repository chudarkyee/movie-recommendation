// 실제 포스터가 등록되기 전까지 사용하는 공통 안내 이미지입니다.
const pendingPoster = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="#ede5d6"/><rect x="55" y="78" width="90" height="62" rx="6" fill="none" stroke="#9b8877" stroke-width="3"/><path d="M55 98h90M68 78l15 20m16-20 15 20m16-20 15 20" fill="none" stroke="#9b8877" stroke-width="3"/><text x="100" y="175" font-size="15" text-anchor="middle" fill="#76594d">포스터 준비 중</text><text x="100" y="198" font-size="12" text-anchor="middle" fill="#76594d">상세정보</text></svg>');

const movies = [

  {
    title: "인터스텔라", genres: ["SF"], imdbRating: 8.7, imdbId: "tt0816692",
    releaseYear: 2014, releaseDate: "2014.11.06", runtime: 169, director: "크리스토퍼 놀란",
    cast: ["매튜 맥커너히", "앤 해서웨이", "제시카 차스테인", "마이클 케인", "케이시 애플렉"],
    poster: "https://image.ajunews.com/content/image/2015/11/29/20151129112028153809.jpg",
    posterSource: "https://www.ajunews.com/view/20151129111343331",
    streaming: { platform: "Netflix", url: "https://www.netflix.com/kr/title/70305903" },
    summary: "지구에서 살아가기 어려워지자 전직 조종사 쿠퍼는 가족을 남겨 두고 인류의 새 보금자리를 찾으러 떠난다.",
    recommendationReason: "우주 탐사와 상대성이론을 소재로 한 거대한 SF 서사에 가족애와 인류의 미래라는 주제를 결합했습니다. 과학적 상상력과 감정적인 이야기를 함께 즐기고 싶은 관객에게 추천합니다.",
  },
  {
    title: "코코", genres: ["애니메이션"], imdbRating: 8.4, imdbId: "tt2380307",
    releaseYear: 2017, releaseDate: "2018.01.11", runtime: 105, director: "리 언크리치",
    cast: ["안소니 곤잘레스", "가엘 가르시아 베르날", "벤자민 브랫"],
    koreanCast: ["문서윤", "이현", "신용우", "전숙경", "김현심"],
    poster: "https://t1.daumcdn.net/brunch/service/user/7IpR/image/EEzl0kw8N5cmaGUUsdfUt-rGQhY.jpg",
    posterSource: "https://brunch.co.kr/@yuncoach00/71",
    streaming: { platform: "Disney+", url: "https://www.disneyplus.com/ko-kr/browse/entity-ce1ccdca-f468-4960-b67c-026b01ba42ab" },
    summary: "음악가를 꿈꾸는 미겔은 죽은 자들의 세상에서 조상들을 만나 가족이 음악을 금지한 사연을 찾아간다.",
    recommendationReason: "멕시코의 전통과 음악을 화려한 애니메이션으로 풀어내면서, 가족의 기억과 서로를 이해하는 마음을 따뜻하게 전합니다. 유쾌한 모험과 깊은 여운을 모두 원하는 관객에게 잘 맞습니다.",
  },
  {
    title: "남한산성", genres: ["역사","전쟁","액션"],
    imdbRating: 6.8, imdbId: "tt7160176",
    releaseYear: 2017, releaseDate: "2017.10.03", runtime: 140, director: "황동혁",
    cast: ["김윤석","이병헌","박해일"],
    poster: "https://m.media-amazon.com/images/M/MV5BYmQ0Mjg3YTUtNDA0Yi00NmY3LTk0NDAtNTVhZTdhNDlhOWE4XkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg",
    posterSource: "https://www.imdb.com/title/tt7160176/fullcredits/",
    streaming: {"platform":"TVING","url":"https://www.tving.com/contents/M000151233"},
    summary: "병자호란 당시 인조와 조정이 남한산성으로 피신한다. 고립된 상황에서 최명길과 김상헌은 나라를 지킬 방법을 두고 대립한다.",
    recommendationReason: "전쟁 자체보다 위기 속에서 서로 다른 신념이 충돌하는 모습을 깊이 있게 다룹니다."
  },
  {
    title: "명량", genres: ["역사","전쟁","액션"],
    imdbRating: 7.1, imdbId: "tt3541262",
    releaseYear: 2014, releaseDate: "2014.07.30", runtime: 126, director: "김한민",
    cast: ["최민식","류승룡","조진웅"],
    poster: "https://image.tmdb.org/t/p/original/oiGWBskDMrP8zTJ5XqHPiPh6Ir2.jpg",
    posterSource: "https://www.themoviedb.org/movie/282631/images/posters?language=ko-KR",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/80011706"},
    summary: "이순신은 크게 열세인 조선 수군을 이끌고 명량 해협에서 일본 수군에 맞선다.",
    recommendationReason: "압도적인 열세를 극복하는 전략과 리더십, 긴장감 넘치는 해전 연출이 인상적입니다."
  },
  {
    title: "택시운전사", genres: ["역사"],
    imdbRating: 7.9, imdbId: "tt6878038",
    releaseYear: 2017, releaseDate: "2017.08.02", runtime: 138, director: "장훈",
    cast: ["송강호","토마스 크레취만","유해진"],
    poster: "https://t1.daumcdn.net/brunch/service/user/2U0w/image/e-2XgmHIcX5i8jZi9y3GNJn8mi8.jpg",
    posterSource: "https://brunch.co.kr/@roundej85/58",
    streaming: {"platform":"TVING","url":"https://www.tving.com/contents/M000368886"},
    summary: "서울의 택시기사 만섭은 독일 기자를 태우고 1980년 광주로 향한다. 현지에서 마주한 현실은 그의 선택을 바꾼다.",
    recommendationReason: "평범한 시민의 시선을 통해 역사적 사건과 책임의 의미를 생각하게 합니다."
  },
  {
    title: "그녀", genres: ["SF","로맨스"],
    imdbRating: 8, imdbId: "tt1798709",
    releaseYear: 2013, releaseDate: "2014.05.22", runtime: 126, director: "스파이크 존즈",
    cast: ["호아킨 피닉스","스칼릿 조핸슨","에이미 애덤스"],
    poster: "https://m.media-amazon.com/images/M/MV5BZDU5NTAyYjMtN2QxNy00MjE4LTg0MDQtZDE2NWYwMjk4MDc4XkEyXkFqcGc%40._V1_.jpg",
    posterSource: "https://www.imdb.com/title/tt1798709/mediaviewer/rm1539299328/",
    streaming: {"platform":"Watcha","url":"https://watcha.com/contents/mWyzmNO"},
    summary: "외로운 대필 작가 테오도르는 인공지능 운영체제 사만다와 대화하며 특별한 관계를 맺는다.",
    recommendationReason: "인공지능 시대의 사랑과 외로움, 관계의 본질을 섬세하게 탐구합니다."
  },
  {
    title: "어벤져스", genres: ["SF","액션"],
    imdbRating: 8, imdbId: "tt0848228",
    releaseYear: 2012, releaseDate: "2012.04.26", runtime: 143, director: "조스 웨던",
    cast: ["로버트 다우니 주니어","크리스 에반스","스칼릿 조핸슨"],
    poster: "https://image.cine21.com/cine21/poster/2012/0319/19_50_28__4f670f744c37b.jpg",
    posterSource: "https://cine21.com/movie/info/?movie_id=30742",
    streaming: {"platform":"Disney+","url":"https://www.disneyplus.com/ko-kr/browse/entity-d2ab699b-67da-4906-a7a4-5bc542c953cf"},
    summary: "로키의 위협에 맞서기 위해 서로 다른 능력과 성격을 지닌 영웅들이 한 팀으로 모인다.",
    recommendationReason: "개성 강한 영웅들의 갈등과 협력, 대규모 액션을 함께 즐길 수 있습니다."
  },
  {
    title: "인셉션", genres: ["SF","액션","공포/스릴러"],
    imdbRating: 8.8, imdbId: "tt1375666",
    releaseYear: 2010, releaseDate: "2010.07.21", runtime: 148, director: "크리스토퍼 놀란",
    cast: ["레오나르도 디카프리오","조셉 고든 레빗","엘리엇 페이지"],
    poster: "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/59a8866f-c008-4524-9716-39675622620c/1920x",
    posterSource: "https://www.kinopoisk.ru/picture/1309670/",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/70131314"},
    summary: "타인의 꿈에 들어가는 코브는 정보를 훔치는 대신 한 사람의 무의식에 생각을 심는 임무를 맡는다.",
    recommendationReason: "여러 층위의 꿈과 시간 구조를 따라가며 퍼즐을 푸는 재미가 뛰어납니다."
  },
  {
    title: "매트릭스", genres: ["SF","액션"],
    imdbRating: 8.7, imdbId: "tt0133093",
    releaseYear: 1999, releaseDate: "1999.05.15", runtime: 136, director: "라나 워쇼스키, 릴리 워쇼스키",
    cast: ["키아누 리브스","로런스 피시번","캐리 앤 모스"],
    poster: "https://cdn.chunchu.yonsei.ac.kr/news/photo/202105/27955_15029_1430.jpg",
    posterSource: "https://chunchu.yonsei.ac.kr/news/articleView.html?idxno=27955",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/20557937"},
    summary: "해커 네오는 자신이 살아온 세계에 숨겨진 진실을 알게 되고 현실을 되찾기 위한 싸움에 뛰어든다.",
    recommendationReason: "현실과 가상 세계에 관한 철학적 질문을 독창적인 액션과 결합한 작품입니다."
  },
  {
    title: "센과 치히로의 행방불명", genres: ["애니메이션"],
    imdbRating: 8.6, imdbId: "tt0245429",
    releaseYear: 2001, releaseDate: "2002.06.28", runtime: 125, director: "미야자키 하야오",
    cast: ["히이라기 루미","이리노 미유","나츠키 마리"],
    poster: "https://image.tmdb.org/t/p/original/aZuBfbR0PnCb2up7lqHDsgJlLjs.jpg",
    posterSource: "https://www.themoviedb.org/movie/129/images/posters?language=ko-KR",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/60023642"},
    summary: "치히로는 부모와 함께 신비한 세계에 들어갔다가 홀로 남게 되고, 부모를 구하기 위해 온천장에서 일한다.",
    recommendationReason: "풍부한 상상력과 치히로의 성장을 통해 용기와 정체성의 의미를 느낄 수 있습니다."
  },
  {
    title: "너의 이름은.", genres: ["애니메이션","로맨스"],
    imdbRating: 8.4, imdbId: "tt5311514",
    releaseYear: 2016, releaseDate: "2017.01.04", runtime: 106, director: "신카이 마코토",
    cast: ["카미키 류노스케","카미시라이시 모네"],
    poster: "https://digitalchosun.dizzo.com/site/data/img_dir/2017/01/12/2017011212197_0.jpg",
    posterSource: "https://digitalchosun.dizzo.com/site/data/html_dir/2017/01/12/2017011212197.html",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/80161371"},
    summary: "도쿄의 소년 타키와 시골의 소녀 미츠하는 서로의 몸이 바뀌는 기묘한 경험을 하며 연결된다.",
    recommendationReason: "아름다운 배경과 음악, 시간과 인연을 엮은 로맨스가 긴 여운을 남깁니다."
  },
  {
    title: "하울의 움직이는 성", genres: ["애니메이션","로맨스"],
    imdbRating: 8.2, imdbId: "tt0347149",
    releaseYear: 2004, releaseDate: "2004.12.23", runtime: 119, director: "미야자키 하야오",
    cast: ["바이쇼 치에코","기무라 타쿠야","미와 아키히로"],
    poster: "https://image.cine21.com/cine21/poster/2014/1114/13_45_28__546588e892226.jpg",
    posterSource: "https://cine21.com/movie/info/?movie_id=9228",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/70028883"},
    summary: "저주로 노인의 모습이 된 소피는 마법사 하울의 움직이는 성에 머물며 새로운 삶을 시작한다.",
    recommendationReason: "환상적인 세계관 속에서 외모와 편견, 사랑과 전쟁의 의미를 돌아보게 합니다."
  },
  {
    title: "인사이드 아웃", genres: ["애니메이션","코미디"],
    imdbRating: 8.1, imdbId: "tt2096673",
    releaseYear: 2015, releaseDate: "2015.07.09", runtime: 95, director: "피트 닥터",
    cast: ["에이미 포엘러","필리스 스미스","빌 헤이더"],
    poster: "https://img1.daumcdn.net/thumb/R1280x0.fjpg/?fname=http%3A%2F%2Ft1.daumcdn.net%2Fbrunch%2Fservice%2Fuser%2F773p%2Fimage%2FI4x43E1qYPs7fuOeK4OAG3_tyW8.jpg",
    posterSource: "https://brunch.co.kr/@xkrrudfbs45/21",
    streaming: {"platform":"Disney+","url":"https://www.disneyplus.com/ko-kr/browse/entity-d4b87168-7d0b-49bc-b138-457ab7723feb"},
    summary: "이사로 혼란을 겪는 라일리의 머릿속에서 기쁨과 슬픔이 감정 본부를 벗어나면서 모험이 시작된다.",
    recommendationReason: "슬픔을 포함한 모든 감정이 필요한 이유를 유쾌하고 따뜻하게 전달합니다."
  },
  {
    title: "쿵푸팬더", genres: ["애니메이션","액션","코미디"],
    imdbRating: 7.6, imdbId: "tt0441773",
    releaseYear: 2008, releaseDate: "2008.06.05", runtime: 90, director: "마크 오스본, 존 스티븐슨",
    cast: ["잭 블랙","더스틴 호프먼","안젤리나 졸리"],
    poster: "https://image.tmdb.org/t/p/original/c3Dzd3A3QE0LkKb5HMOHTzs2Fyg.jpg",
    posterSource: "https://www.themoviedb.org/movie/9502-kung-fu-panda/images/posters?language=ko-KR",
    streaming: {"platform":"Watcha","url":"https://watcha.com/ko/contents/mOk6qjW"},
    summary: "쿵푸를 동경하는 팬더 포가 뜻밖에 용의 전사로 선택되어 수련과 도전에 나선다.",
    recommendationReason: "코믹한 액션과 자신의 가능성을 믿는다는 메시지가 조화를 이룹니다."
  },
  {
    title: "덩케르크", genres: ["전쟁","역사","액션"],
    imdbRating: 7.8, imdbId: "tt5013056",
    releaseYear: 2017, releaseDate: "2017.07.20", runtime: 107, director: "크리스토퍼 놀란",
    cast: ["핀 화이트헤드","톰 하디","마크 라이런스"],
    poster: "https://talkimg.imbc.com/TVianUpload/tvian/TViews/image/2016/12/20/pUGaMcGIb9wE636178303879007624.jpg",
    posterSource: "https://enews.imbc.com/News/RetrieveNewsInfo/195721",
    streaming: {"platform":"TVING","url":"https://www.tving.com/contents/M000380448"},
    summary: "제2차 세계대전 중 덩케르크 해안에 고립된 연합군의 철수를 위해 군인과 민간인이 힘을 모은다.",
    recommendationReason: "육지와 바다, 하늘의 시점을 교차시키는 연출과 생존의 긴박함이 돋보입니다."
  },
  {
    title: "인천상륙작전", genres: ["전쟁","역사","액션"],
    imdbRating: 6.2, imdbId: "tt4939066",
    releaseYear: 2016, releaseDate: "2016.07.27", runtime: 115, director: "이재한",
    cast: ["이정재","이범수","리암 니슨"],
    poster: "https://minio.nculture.org/amsweb-opt/multimedia_assets/157/21725/9716/c/21725-full-size.jpg",
    posterSource: "https://ncms.nculture.org/korean-war/story/4168",
    streaming: {"platform":"Watcha","url":"https://watcha.com/ko/contents/m5aVlap"},
    summary: "한국전쟁 중 인천상륙작전을 앞두고 해군 첩보부대가 위험한 정보 수집 임무에 나선다.",
    recommendationReason: "역사적 작전의 이면에 놓인 인물들의 헌신과 긴장감을 살펴볼 수 있습니다."
  },
  {
    title: "1917", genres: ["전쟁","역사","액션"],
    imdbRating: 8.2, imdbId: "tt8579674",
    releaseYear: 2019, releaseDate: "2020.02.19", runtime: 119, director: "샘 멘데스",
    cast: ["조지 매케이","딘 찰스 채프먼"],
    poster: "https://image.cine21.com/cine21/poster/2020/0212/16_02_00__5e43a2e8c9656.jpg",
    posterSource: "https://cine21.com/movie/info/?movie_id=55701",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/81140931"},
    summary: "제1차 세계대전 중 두 병사는 동료들을 위험에서 구하기 위한 메시지를 전달하는 임무를 맡는다.",
    recommendationReason: "끊김 없는 듯한 촬영 방식이 전쟁터를 함께 걷는 듯한 몰입감을 선사합니다."
  },
  {
    title: "태극기 휘날리며", genres: ["전쟁","역사","액션"],
    imdbRating: 8, imdbId: "tt0386064",
    releaseYear: 2004, releaseDate: "2004.02.05", runtime: 148, director: "강제규",
    cast: ["장동건","원빈","이은주"],
    poster: "https://mblogthumb-phinf.pstatic.net/MjAyMTA2MjNfMjMw/MDAxNjI0NDM2NjExMTQx.lfP3ozf7elFcGJn3WPsOSLsVLLH5HnjFuYCbDyg8n04g.Xjg9i5id7lSfUiFzSmyds_gkohlhfb0i_JsKmxZ3Yi0g.JPEG.mopaspr/%EC%82%AC%EC%A7%841.jpeg?type=w800",
    posterSource: "https://blog.naver.com/mopaspr/222409510824?viewType=pc",
    streaming: {"platform":"Watcha","url":"https://watcha.com/ko/contents/mQO8leO"},
    summary: "한국전쟁으로 전선에 내몰린 형 진태와 동생 진석은 서로를 지키려 하지만 전쟁은 형제의 관계를 흔든다.",
    recommendationReason: "전쟁의 비극을 가족의 관계로 보여주며 분단과 희생의 의미를 생각하게 합니다."
  },
  {
    title: "쇼생크 탈출", genres: ["범죄"],
    imdbRating: 9.3, imdbId: "tt0111161",
    releaseYear: 1994, releaseDate: "1995.01.28", runtime: 142, director: "프랭크 다라본트",
    cast: ["팀 로빈스","모건 프리먼"],
    poster: "https://m.media-amazon.com/images/M/MV5BM2I0Yjg4OWItZWVmNi00MjJkLWEwZjctZjVjOTgwYWNmODhmXkEyXkFqcGc%40._V1_.jpg",
    posterSource: "https://www.imdb.com/title/tt0111161/mediaviewer/rm2318826752/",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/70005379"},
    summary: "억울하게 수감된 은행가 앤디는 쇼생크 교도소에서 레드와 우정을 쌓고 희망을 잃지 않으려 노력한다.",
    recommendationReason: "자유와 희망, 오랜 우정의 가치를 진정성 있게 전달하는 작품입니다."
  },
  {
    title: "어느 가족", genres: ["범죄"],
    imdbRating: 7.9, imdbId: "tt8075192",
    releaseYear: 2018, releaseDate: "2018.07.26", runtime: 121, director: "고레에다 히로카즈",
    cast: ["릴리 프랭키","안도 사쿠라","마츠오카 마유"],
    poster: "https://img1.daumcdn.net/thumb/R1280x0.fjpg/?fname=http%3A%2F%2Ft1.daumcdn.net%2Fbrunch%2Fservice%2Fuser%2F1hP1%2Fimage%2FEbreO6Qx-G51GvOaeklPxMfyhsk.jpg",
    posterSource: "https://brunch.co.kr/@dnfladydgk/364",
    streaming: {"platform":"Watcha","url":"https://watcha.com/contents/m5nQX33"},
    summary: "가난하지만 서로를 의지하며 살아가는 가족이 어린 소녀를 데려오면서 그들의 삶과 관계에 변화가 생긴다.",
    recommendationReason: "혈연과 제도만으로 설명하기 어려운 가족의 의미를 차분하게 질문합니다."
  },
  {
    title: "곡성", genres: ["공포/스릴러","미스터리"],
    imdbRating: 7.4, imdbId: "tt5215952",
    releaseYear: 2016, releaseDate: "2016.05.12", runtime: 156, director: "나홍진",
    cast: ["곽도원","황정민","천우희","쿠니무라 준"],
    poster: "https://image.tmdb.org/t/p/original/ddRulEfyQlUimCNhM13NfZnIJwK.jpg",
    posterSource: "https://www.themoviedb.org/movie/293670/images/posters?language=ko-KR",
    streaming: {"platform":"Disney+","url":"https://www.disneyplus.com/ko-kr/browse/entity-62b14d2b-7e05-4c3e-8016-1cfaf87d3378"},
    summary: "낯선 외지인이 나타난 마을에서 기이한 사건이 이어지고 경찰 종구는 가족을 지키기 위해 진실을 쫓는다.",
    recommendationReason: "불확실한 단서와 민속적 공포가 어우러져 관람 후에도 다양한 해석을 가능하게 합니다."
  },
  {
    title: "겟 아웃", genres: ["공포/스릴러","미스터리"],
    imdbRating: 7.8, imdbId: "tt5052448",
    releaseYear: 2017, releaseDate: "2017.05.17", runtime: 103, director: "조던 필",
    cast: ["다니엘 칼루야","앨리슨 윌리엄스"],
    poster: "https://images.justwatch.com/poster/309921161/s718/get-out.jpg",
    posterSource: "https://www.justwatch.com/kr/영화/get-out",
    streaming: {"platform":"Watcha","url":"https://watcha.com/contents/mdKBMrJ"},
    summary: "크리스는 여자친구의 부모를 만나러 갔다가 가족과 주변 사람들의 행동에서 이상한 분위기를 감지한다.",
    recommendationReason: "사회적 편견에 대한 풍자를 심리적 긴장과 결합한 독창적인 스릴러입니다."
  },
  {
    title: "유전", genres: ["공포/스릴러","미스터리"],
    imdbRating: 7.3, imdbId: "tt7784604",
    releaseYear: 2018, releaseDate: "2018.06.07", runtime: 127, director: "아리 애스터",
    cast: ["토니 콜렛","알렉스 울프","밀리 샤피로"],
    poster: "https://image.cine21.com/cine21/poster/2020/0407/11_57_13__5e8bec09a2c5b.jpg",
    posterSource: "https://cine21.com/movie/info/?movie_id=52743",
    streaming: {"platform":"TVING","url":"https://www.tving.com/contents/M000380261"},
    summary: "가족의 죽음 이후 애니의 집안에 설명할 수 없는 사건이 이어지고 숨겨진 비밀이 드러나기 시작한다.",
    recommendationReason: "불안한 가족관계와 치밀한 복선으로 서서히 공포를 쌓아 올립니다."
  },
  {
    title: "나의 문어 선생님", genres: ["다큐멘터리"],
    imdbRating: 8.1, imdbId: "tt12888462",
    releaseYear: 2020, releaseDate: "2020.09.07", releaseDateLabel: "국내 OTT 공개일", runtime: 85, director: "피파 얼리치, 제임스 리드",
    cast: ["크레이그 포스터"],
    poster: "https://images.metahub.space/poster/medium/tt12888462/img",
    posterSource: "https://www.imdb.com/title/tt12888462/",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/81045007"},
    summary: "남아프리카 해안의 해초 숲을 탐사하는 크레이그 포스터가 한 문어를 꾸준히 관찰하며 교감을 쌓는다.",
    recommendationReason: "아름다운 수중 영상과 생명에 대한 관찰을 통해 자연과 인간의 관계를 돌아보게 합니다."
  },
  {
    title: "프리 솔로", genres: ["다큐멘터리"],
    imdbRating: 8.1, imdbId: "tt7775622",
    releaseYear: 2018, releaseDate: "2019.03.09", releaseDateLabel: "국내 방영일 (KBS1)", runtime: 100, director: "엘리자베스 차이 바사렐리, 지미 친",
    cast: ["알렉스 호놀드"],
    poster: "https://images.metahub.space/poster/medium/tt7775622/img",
    posterSource: "https://www.imdb.com/title/tt7775622/",
    streaming: {"platform":"Disney+","url":"https://www.disneyplus.com/ko-kr/browse/entity-5bc87ba3-cda0-4f46-b81c-4c3ea170e9d1"},
    summary: "암벽등반가 알렉스 호놀드가 엘 캐피탄을 로프 없이 오르는 도전을 준비하는 과정을 기록한다.",
    recommendationReason: "도전의 긴장뿐 아니라 목표를 추구하는 사람의 심리와 주변 관계까지 보여줍니다."
  },
  {
    title: "님아, 그 강을 건너지 마오", genres: ["다큐멘터리","로맨스"],
    imdbRating: 7.9, imdbId: "tt4063314",
    releaseYear: 2014, releaseDate: "2014.11.27", runtime: 86, director: "진모영",
    cast: ["조병만","강계열"],
    poster: "https://images.1screen.tv/poster/3ee31765-6352-4e13-b00e-f29ed1b347be.jpeg",
    posterSource: "https://1screen.ciatr.jp/movie/191776",
    streaming: {"platform":"TVING","url":"https://www.tving.com/contents/M000094752"},
    summary: "오랜 세월을 함께 살아온 노부부의 소박한 일상과 서로를 향한 애정, 다가오는 이별을 담는다.",
    recommendationReason: "화려한 연출 없이도 함께 나이 들어가는 삶과 사랑의 깊이를 전합니다."
  },
  {
    title: "타이타닉", genres: ["로맨스","역사"],
    imdbRating: 8, imdbId: "tt0120338",
    releaseYear: 1997, releaseDate: "1998.02.20", runtime: 194, director: "제임스 카메론",
    cast: ["레오나르도 디카프리오","케이트 윈슬렛"],
    poster: "https://media-cache.cinematerial.com/p/500x/urgigo42/titanic-south-korean-movie-poster.jpg?v=1673648307",
    posterSource: "https://www.cinematerial.com/movies/titanic-i120338/p/urgigo42",
    streaming: {"platform":"Disney+","url":"https://www.disneyplus.com/ko-kr/browse/entity-ed94de01-f394-4d37-9888-1186bd143ec8"},
    summary: "타이타닉호에 승선한 잭과 로즈가 신분의 차이를 넘어 사랑에 빠지지만 항해는 뜻밖의 비극을 맞는다.",
    recommendationReason: "역사적 사건의 규모와 인물들의 애틋한 사랑을 결합한 대표적인 로맨스입니다."
  },
  {
    title: "비포 선라이즈", genres: ["로맨스"],
    imdbRating: 8.1, imdbId: "tt0112471",
    releaseYear: 1995, releaseDate: "1996.03.30", runtime: 105, director: "리처드 링클레이터",
    cast: ["에단 호크","줄리 델피"],
    poster: "https://www.cinecube.co.kr/uploads/MOVIE/20240708113755716.jpg",
    posterSource: "https://www.cinecube.co.kr/cinema/view/4403",
    streaming: {"platform":"Watcha","url":"https://watcha.com/ko/contents/mgdMNw5"},
    summary: "기차에서 우연히 만난 제시와 셀린은 빈에서 하룻밤을 함께 보내며 삶과 사랑에 관해 대화한다.",
    recommendationReason: "자연스러운 대화와 짧은 만남만으로도 깊은 감정을 만들어 내는 영화입니다."
  },
  {
    title: "이터널 선샤인", genres: ["로맨스","SF"],
    imdbRating: 8.3, imdbId: "tt0338013",
    releaseYear: 2004, releaseDate: "2005.11.10", runtime: 108, director: "미셸 공드리",
    cast: ["짐 캐리","케이트 윈슬렛"],
    poster: "https://img6.yna.co.kr/etc/inner/KR/2024/12/10/AKR20241210119400005_01_i_P4.jpg",
    posterSource: "https://www.yna.co.kr/view/AKR20241210119400005",
    streaming: {"platform":"Watcha","url":"https://watcha.com/ko/contents/m85X9LW"},
    summary: "이별한 조엘은 연인에 관한 기억을 지우기로 하지만 기억을 되짚으며 관계의 소중함을 깨닫는다.",
    recommendationReason: "기억을 지우는 SF적 설정을 활용해 사랑과 상처의 의미를 독특하게 풀어냅니다."
  },
  {
    title: "메멘토", genres: ["미스터리","공포/스릴러"],
    imdbRating: 8.4, imdbId: "tt0209144",
    releaseYear: 2000, releaseDate: "2001.08.24", runtime: 113, director: "크리스토퍼 놀란",
    cast: ["가이 피어스","캐리 앤 모스","조 판톨리아노"],
    poster: "https://image.cine21.com/cine21/poster/2020/0804/1401_5f2904a9dbc10.jpg",
    posterSource: "https://cine21.com/movie/info/?movie_id=1401",
    streaming: {"platform":"Watcha","url":"https://watcha.com/ko/contents/mMO2JAO"},
    summary: "새로운 기억을 오래 유지하지 못하는 레너드는 사진과 메모에 의지해 아내의 죽음에 관한 진실을 추적한다.",
    recommendationReason: "비선형적인 이야기 구조가 관객 역시 단서를 조합하도록 만드는 미스터리입니다."
  },
  {
    title: "나이브스 아웃", genres: ["미스터리","범죄","코미디","공포/스릴러"],
    imdbRating: 7.9, imdbId: "tt8946378",
    releaseYear: 2019, releaseDate: "2019.12.04", runtime: 130, director: "라이언 존슨",
    cast: ["다니엘 크레이그","아나 데 아르마스","크리스 에반스"],
    poster: "https://www.cinecube.co.kr/uploads/MOVIE/20200118162845687.jpg",
    posterSource: "https://www.cinecube.co.kr/cinema/view/1124",
    streaming: {"platform":"Watcha","url":"https://watcha.com/ko/contents/m5ZlXxL"},
    summary: "유명 추리소설가의 죽음 이후 탐정 브누아 블랑이 가족들의 상충하는 진술 속에서 진실을 찾는다.",
    recommendationReason: "고전 추리극의 재미에 날카로운 풍자와 유머를 더한 작품입니다."
  },
  {
    title: "헤어질 결심", genres: ["미스터리","로맨스","범죄","공포/스릴러"],
    imdbRating: 7.2, imdbId: "tt12477480",
    releaseYear: 2022, releaseDate: "2022.06.29", runtime: 138, director: "박찬욱",
    cast: ["탕웨이","박해일"],
    poster: "https://cdn.hk01.com/di/media/images/dw/20220812/634759498665299968258709.jpeg/MV-4PJ_3Jf2thyPScAvaYG0YKFZTWxZvqfE32KnxN9g?v=w1920",
    posterSource: "https://www.hk01.com/電影/819943/湯唯於韓國舉辦代表作品展-將重映四部電影-色-戒-竟然無份",
    streaming: { platform: "TVING", url: "https://www.tving.com/contents/M000368670" },
    summary: "산에서 발생한 사망 사건을 조사하는 형사 해준은 사망자의 아내 서래에게 의심과 관심을 동시에 느낀다.",
    recommendationReason: "수사와 로맨스가 얽히는 과정에서 정교한 영상과 절제된 감정 표현이 돋보입니다."
  },
  {
    title: "범죄도시", genres: ["범죄","액션","공포/스릴러"],
    imdbRating: 7.2, imdbId: "tt7468056",
    releaseYear: 2017, releaseDate: "2017.10.03", runtime: 121, director: "강윤성",
    cast: ["마동석","윤계상"],
    poster: "https://image.tmdb.org/t/p/original/6ABcDZKMEITg8bMwtGMh6ApKIm7.jpg",
    posterSource: "https://www.themoviedb.org/movie/479718/images/posters?language=ko-KR",
    streaming: {"platform":"TVING","url":"https://www.tving.com/contents/M000368880"},
    summary: "서울의 한 지역에서 범죄 조직 간 갈등이 심해지자 형사 마석도와 동료들이 사건 해결에 나선다.",
    recommendationReason: "개성 강한 인물과 빠른 전개, 묵직한 액션이 어우러진 범죄 영화입니다."
  },
  {
    title: "살인의 추억", genres: ["범죄","미스터리","공포/스릴러"],
    imdbRating: 8.1, imdbId: "tt0353969",
    releaseYear: 2003, releaseDate: "2003.04.25", runtime: 131, director: "봉준호",
    cast: ["송강호","김상경","김뢰하"],
    poster: "https://image.tmdb.org/t/p/original/3I1Ng4sxDUyPOdVu3lQ20N14PGE.jpg",
    posterSource: "https://www.themoviedb.org/movie/11423/images/posters?language=ko-KR",
    streaming: {"platform":"TVING","url":"https://www.tving.com/contents/M000232835"},
    summary: "연이어 발생하는 살인 사건을 해결하기 위해 서로 다른 수사 방식을 가진 형사들이 협력한다.",
    recommendationReason: "미제 사건의 답답함과 당시 사회의 모습을 함께 담아내는 연출이 인상적입니다."
  },
  {
    title: "신세계", genres: ["범죄","공포/스릴러"],
    imdbRating: 7.5, imdbId: "tt2625030",
    releaseYear: 2013, releaseDate: "2013.02.21", runtime: 134, director: "박훈정",
    cast: ["이정재","최민식","황정민"],
    poster: "https://qna.smzdm.com/202003/27/5e7d75159ac236335.jpg_e1080.jpg",
    posterSource: "https://post.smzdm.com/p/a992owzo/",
    streaming: {"platform":"Watcha","url":"https://watcha.com/ko/contents/m5e8v3d"},
    summary: "범죄 조직에 잠입한 경찰 이자성은 조직의 후계 구도를 둘러싼 갈등 속에서 정체성과 충성심 사이에 놓인다.",
    recommendationReason: "인물 간 신뢰와 배신, 선택의 무게를 밀도 높게 다루는 누아르입니다."
  },
  {
    title: "매드맥스: 분노의 도로", genres: ["액션","SF"],
    imdbRating: 8.1, imdbId: "tt1392190",
    releaseYear: 2015, releaseDate: "2015.05.14", runtime: 121, director: "조지 밀러",
    cast: ["톰 하디","샤를리즈 테론","니콜라스 홀트"],
    poster: "https://image.cine21.com/cine21/poster/2020/0518/16_02_26__5ec2330292fca.jpg",
    posterSource: "https://cine21.com/movie/info/?movie_id=30208",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/80025919"},
    summary: "황폐해진 미래의 사막에서 맥스와 퓨리오사는 폭군의 지배를 벗어나기 위해 힘을 합친다.",
    recommendationReason: "역동적인 추격 연출과 시각적 세계관이 강렬한 영화적 경험을 제공합니다."
  },
  {
    title: "존 윅", genres: ["액션","범죄","공포/스릴러"],
    imdbRating: 7.5, imdbId: "tt2911666",
    releaseYear: 2014, releaseDate: "2015.01.21", runtime: 101, director: "채드 스타헬스키",
    cast: ["키아누 리브스","마이클 니크비스트","알피 앨런"],
    poster: "https://img.sbs.co.kr/newsnet/etv/upload/2014/11/19/30000435949.jpg",
    posterSource: "https://news.sbs.co.kr/news/endPage.do?news_id=N1002693575",
    streaming: {"platform":"Netflix","url":"https://www.netflix.com/kr/title/80013762"},
    summary: "은퇴한 암살자 존 윅은 평온한 일상을 잃은 뒤 자신이 떠났던 세계로 다시 돌아간다.",
    recommendationReason: "절제된 대사와 정교하게 구성된 액션, 독특한 범죄 세계관이 매력적입니다."
  },
  {
    title: "베테랑", genres: ["액션","범죄","코미디"],
    imdbRating: 7, imdbId: "tt4768764",
    releaseYear: 2015, releaseDate: "2015.08.05", runtime: 123, director: "류승완",
    cast: ["황정민","유아인","유해진","오달수"],
    poster: "https://image.tmdb.org/t/p/original/aU3935dGufdeVgNHMPv2IxcdUah.jpg",
    posterSource: "https://www.themoviedb.org/movie/346646/images/posters?language=ko-KR",
    streaming: { platform: "Netflix", url: "https://www.netflix.com/kr/title/80068011" },
    summary: "형사 서도철은 재벌 3세 조태오와 관련된 사건을 조사하며 권력과 부딪힌다.",
    recommendationReason: "불공정한 권력에 맞서는 통쾌한 이야기와 유쾌한 팀워크를 즐길 수 있습니다."
  },
  {
    title: "극한직업", genres: ["코미디","액션","범죄"],
    imdbRating: 7.1, imdbId: "tt9541602",
    releaseYear: 2019, releaseDate: "2019.01.23", runtime: 111, director: "이병헌",
    cast: ["류승룡","이하늬","진선규","이동휘","공명"],
    poster: "https://m.media-amazon.com/images/M/MV5BNjkwYmRiY2EtYTAwZi00ZTA1LTk4OTgtNzlhYTVlM2RmOWExXkEyXkFqcGc%40._V1_.jpg",
    posterSource: "https://www.imdb.com/title/tt9541602/",
    streaming: {"platform":"TVING","url":"https://www.tving.com/contents/M000369853"},
    summary: "마약반 형사들이 잠복수사를 위해 치킨집을 운영하지만 예상 밖의 장사 성공으로 계획이 꼬인다.",
    recommendationReason: "기발한 설정과 배우들의 호흡, 코미디와 액션의 균형이 뛰어납니다."
  },
  {
    title: "그랜드 부다페스트 호텔", genres: ["코미디","범죄"],
    imdbRating: 8.1, imdbId: "tt2278388",
    releaseYear: 2014, releaseDate: "2014.03.20", runtime: 100, director: "웨스 앤더슨",
    cast: ["랄프 파인즈","토니 레볼로리","시얼샤 로넌"],
    poster: "https://img1.daumcdn.net/thumb/R1280x0.fjpg/?fname=http%3A%2F%2Ft1.daumcdn.net%2Fbrunch%2Fservice%2Fuser%2F3oZA%2Fimage%2Fml_g28_Le8USu0JhkNEvpqx2OhY.jpg",
    posterSource: "https://brunch.co.kr/@930/258",
    streaming: {"platform":"Disney+","url":"https://www.disneyplus.com/ko-kr/browse/entity-6a6e4a89-b567-47af-9943-1b5230a2d6cd"},
    summary: "호텔 지배인 구스타브와 로비 보이 제로는 유산과 관련된 사건에 휘말리며 뜻밖의 모험을 시작한다.",
    recommendationReason: "정교한 대칭 구도와 색채, 독특한 유머와 시대적 향수가 돋보입니다."
  },
  {
    title: "세 얼간이", genres: ["코미디","로맨스"],
    imdbRating: 8.4, imdbId: "tt1187043",
    releaseYear: 2009, releaseDate: "2011.08.18", runtime: 171, director: "라지쿠마르 히라니",
    cast: ["아미르 칸","R. 마드하반","샤르만 조시","카리나 카푸르"],
    poster: "https://image.cine21.com/cine21/poster/2016/1014/16_33_57__58008a65700f2.jpg",
    posterSource: "https://cine21.com/movie/info/?movie_id=28206",
    streaming: {"platform":"Watcha","url":"https://watcha.com/ko/contents/mOk6rwW"},
    summary: "공과대학에서 만난 세 친구는 성적과 경쟁을 중시하는 교육 환경 속에서 각자의 꿈을 찾아간다.",
    recommendationReason: "교육과 진로에 대한 고민을 유쾌한 우정 이야기로 풀어내 대학생에게도 공감되는 작품입니다."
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
