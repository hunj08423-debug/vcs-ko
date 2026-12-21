/* 사이트 전체에 쓰는 이름과 주소 — 이름을 바꿀 때는 여기만 고친다.
   2026-12-14 · 지훈 님 요청 · VCS를 잘 소개하고 VCS로 이어지게: 모든 전시 페이지가 함께 쓰는 VCS 소개(vcs)를 더함.
     숫자와 설명은 thevcs.org의 첫 화면·소개·메일·팟캐스트·영상 페이지에서 직접 확인한 것만 적었다.
     en은 VCS 검토용 영어다. 검토용 링크에서만 보인다. */
window.VCS_SITE = {
  name: '그림으로 읽는 성경',
  sub: 'VCS 해설 한국어 번역',
  url: 'https://hunj08423-debug.github.io/vcs-ko/',
  home: 'index.html',
  vcs: {
    home: 'https://thevcs.org/',
    intro: {
      // 2026-12-14 · 지훈 님 요청(09:04) · 숫자는 상자 대신 글 속에 (전시 400개 넘게·고화질 그림 1,200점 넘게 — thevcs.org 첫 화면)
      ko: 'VCS(The Visual Commentary on Scripture)는 영국 킹스 칼리지 런던의 신학·종교학부에서 펴내는 무료 온라인 자료예요. 성경 본문 하나를 그림 세 점과 함께 읽는데, 신학자·미술사학자·성서학자가 그림마다 해설을 쓰고 세 그림을 함께 보는 비교 해설로 마무리해요. 이렇게 엮은 전시가 400개가 넘고, 고화질 그림도 1,200점이 넘어요.',
      en: 'Site addition — introduction to the VCS: the VCS is a free online publication from the Department of Theology and Religious Studies at King’s College London. Each exhibition reads one Bible passage with three artworks; theologians, art historians and biblical scholars write a commentary on each work and a comparative commentary on all three. There are over 400 exhibitions and more than 1,200 high-resolution artworks.'
    },
    stay: [
      {
        title: 'Bible & Art Daily', href: 'https://thevcs.org/bible-and-art-daily',
        ko: '날마다 성경 구절 하나와 그림 한 점, 해설을 메일로 보내 줘요. 무료예요.',
        en: 'A free daily email with a Bible passage, an artwork and a commentary.'
      },
      {
        title: 'Exhibition of the Week', href: 'https://thevcs.org/sign-vcs-emails',
        ko: '한 주에 한 번, 골라 둔 VCS 전시를 메일로 보내 줘요. 무료예요.',
        en: 'A free weekly email with a specially chosen exhibition.'
      },
      {
        title: 'Bible & Art Reframed', href: 'https://thevcs.org/bible-art-reframed-podcast',
        ko: 'VCS 팀의 성서학자 Michelle Fletcher 박사와 미술사학자 Joost Joustra 박사가 뜻밖의 그림과 성경 구절을 짝지어 이야기하는 팟캐스트예요. Apple Podcasts, Spotify, YouTube에서 들을 수 있어요.',
        en: 'The VCS podcast in which the biblical scholar Dr Michelle Fletcher and the art historian Dr Joost Joustra explore unexpected pairings of artworks and Bible passages.'
      },
      {
        title: 'Bible & Art Videos', href: 'https://thevcs.org/bible-art-videos',
        ko: '베를린 국립박물관과 함께 만든 「Unlocking Christian Art」 같은 짧은 영상들이에요.',
        en: 'Short films, such as “Unlocking Christian Art”, made with the National Museums in Berlin.'
      }
    ],
    browse: [
      { ko: '구약·외경 전시', href: 'https://thevcs.org/exhibitions/old-testament' },
      { ko: '신약 전시', href: 'https://thevcs.org/exhibitions/new-testament' },
      { ko: '화가로 찾기', href: 'https://thevcs.org/artists' },
      { ko: '필자로 찾기', href: 'https://thevcs.org/authors' }
    ],
    tip: {
      ko: 'VCS는 영어 사이트예요. 크롬 같은 브라우저의 ‘번역’ 기능을 켜면 한국어로 대강 읽어 볼 수 있어요.',
      en: 'Tip for Korean readers: browser translation can help them read the VCS.'
    }
  }
};

/* 페이지와 팝업에서 공통으로 쓰는 미디어 열람 안내 */
;(function () {
  var here = document.currentScript;
  if (!here || !here.src || document.querySelector('script[data-view-media-loader]')) return;
  var script = document.createElement('script');
  script.dataset.viewMediaLoader = '1';
  script.src = new URL('view-media.js?v=1', here.src).href;
  (document.head || document.documentElement).appendChild(script);
})();
