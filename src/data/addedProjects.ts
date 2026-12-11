const root = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/projects`;

type AddedProject = { title: string; folder: string; thumbnail: string; description: string[]; images: string[]; vimeo?: string };

export const addedProjects: Record<string, AddedProject> = {
  "vdas-02/mcp-project-pizza-hut": { title: "MCP Project - Pizza hut", folder: "2026/Pizza Hut", thumbnail: "제목 없음.png", images: [
    ...[1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => `86th-A조-권혁의-MCP-ppt_${n}.png`),
    "차 시트 사이즈 줄인거.png", "캐릭터 시트 합친거.png", "피자헛 크라프트 박스 모형 4면도.png",
    "dreamina-2026-12-03-2417-Create a photorealistic, distant aerial.jpeg",
    "dreamina-2026-12-04-4043-Create a single photorealistic close-up.jpeg",
    "dreamina-2026-12-04-4571-Create a photorealistic bust-shot image.jpeg",
    "dreamina-2026-12-04-5081-Create a single photorealistic image of.jpeg",
    "dreamina-2026-12-04-9999-Create a photorealistic close-up image o.jpeg",
  ], description: ["언리얼과 Codex의 MCP 연동 및 AI를 활용해 만든 피자헛 광고 영상입니다.", "돌고래유괴단이 유머러스하게 재해석한 피자헛 광고에서 영감을 받았으며, 저 또한 개그 포인트에 큰 비중을 두었습니다."] },
  "vdas-02/metahuman-sandiego-padres": { title: "MetaHuman_Sandiego Padres", folder: "2026/Meta Human", thumbnail: "C조_권혁의_메타휴먼_4.png", vimeo: "1252421109", images: ["C조_권혁의_메타휴먼_1.png", "C조_권혁의_메타휴먼_2.png", "C조_권혁의_메타휴먼_3.png", "C조_권혁의_메타휴먼_4.png", "캐릭터시트.png", "캐릭터시트_2.png", "01_메인.png", "02_두번째로 밝은거.png", "03.0075.png", "Untitled.png"], description: ["콘셉트를 기획한 후, 언리얼의 MetaHuman으로 가상의 인물을 제작해 포스터를 만드는 프로젝트입니다.", "샌디에고 파드리스가 가상의 레트로 콘셉트 유니폼 출시 화보를 촬영한다는 설정으로, 페르난데스라는 이름의 가상 라틴계 선수를 만들었습니다. 페르소나와 세부 설정을 구체화해 디자인에 반영했습니다."] },
  "vdas-02/sfc": { title: "SFC", folder: "2026/sfc", thumbnail: "3.png", vimeo: "1252385735", images: ["1.png", "2.png", "3.png"], description: ["브이다스 인텐시브 과정을 시작하기 전, 개인 프로젝트로 아트웍 4장을 만드는 작업을 시작했고 첫 아트웍에 에셋이 필요한 상황이었습니다. 하지만 에셋을 구하지 못했고, 블렌더 하드서피스 모델링도 다시 공부해 볼 겸 직접 만들자는 생각으로 모델링을 시작했습니다. 이후 짧은 영상까지 이어서 재미있게 만들었습니다."] },
  "vdas-02/ace98": { title: "ACE98", folder: "2026/Ace 98", thumbnail: "Keyboard_ACE98.mp4_20260402_195941.089.png", vimeo: "1252383776", images: ["195737.611", "195759.245", "195823.298", "195840.452", "195908.876", "195925.773", "195941.089", "195952.771"].map((n) => `Keyboard_ACE98.mp4_20260402_${n}.png`), description: ["브이다스 인텐시브에 들어가기 전, 살짝 여유가 있었습니다. Again, GameBoy라는 개인 프로젝트를 끝내고 좀 쉬려고 했으나, 몸이 너무 근질근질해 이틀 만에 뚝딱 만들었던 영상입니다. 기획 없이 충동적으로 낙서하듯 제작해 아쉬운 부분이 많았지만, 가벼운 스낵처럼 만들었던 프로젝트입니다."] },
  "vdas-02/baseball": { title: "Baseball", folder: "2026/Basball", thumbnail: "1.png", vimeo: "1252389121", images: ["1.png", "2.png"], description: ["브이다스 인텐시브 과정이 끝나고 모션디자이너 과정에 들어가기 전, 시간이 조금 남아 만든 아트웍입니다. @bluebaby.room님의 아트웍을 모작했으며, 생각보다 많은 관심을 받았습니다. 기아 타이거즈를 향한 팬심과 사심을 가득 담아 만들었습니다."] },
  "when-student-01/first-3d": { title: "나의 첫 3D", folder: "Student/첫 쓸디", thumbnail: "1.jpg", images: [1,2,3,4,5,6,7].map((n) => `${n}.jpg`), description: ["2학년 때 처음 Cinema 4D를 배우며 3D에 입문했고, 당시 제작했던 과제들입니다.", "원본 파일은 소실되어, 당시 개인 아카이빙용으로 운영하던 인스타그램 게시글의 이미지들을 가져왔습니다."] },
  "when-student-01/museum": { title: "Gallery", folder: "Student/전시", thumbnail: "24. 전시장_6.png", images: [6,1,2,3,4,5,7].map((n) => `24. 전시장_${n}.png`), description: ["2학년 여름방학, 블렌더를 처음 배울 때 2~3일 만에 뚝딱 만들었던 공간입니다. 당시 현대미술사에 조금씩 관심을 갖고 있었고, 박수근 선생님과 이중섭 선생님의 작품도 사심을 담아 넣었습니다."] },
  "when-student-01/isometric-bar": { title: "Isometric Bar", folder: "2025/아이소메트릭_바", thumbnail: "01.png", images: ["01.png", "02.png", "3.png", "4.png"], description: ["3학년 멘토멘티 수업을 제가 멘토로 진행하면서 팀원들과 동시에 진행했었던 개인작품입니다.", "지금 보니 좀 어둡게 대비가 이상하게 나왔네요"] },
  "when-student-01/toy-factory": { title: "Isometric Toy Factory", folder: "2025/아이소메트릭_장난감", thumbnail: "1_0001.png", images: [1,2,3,4,5].map((n) => `1_000${n}.png`), description: ["졸업작품을 한창 만들던 4학년 여름방학, 하라는 졸업작품 수정은 안 하고 1~2일 만에 일탈처럼 뚝딱 만든 아트웍입니다. 보시다시피 메이플스토리 루디브리엄의 장난감 공장을 테마로 제작했습니다."] },
  "when-student-01/blender": { title: "Blender Training", folder: "Student/Blender", thumbnail: "LP_02.png", images: ["1. Latte_Burn.png", "3. 방_캐주얼.png", "4. 물리엔진 모음_1.mp4", "5. 폭돌이.png", "10. 몬스터볼.png", "11. 게임보이(이브이).mp4", "12. 우리폭돌이 집(였던것).png", "13. 키보드.png", "13. 키보드(애니).mp4", "14. 유체_1.png", "15. 유체_2.png", "16. Gameboy_UV.png", "18. 장난감 비행기.jpg", "19. 로우폴리 공룡 밤.jpg", "19. 로우폴리 공룡.png", "21. 당당이.png", "22. 예술과미학.png", "23. 기말시러!.mp4", "24. 연카_1.png", "25. 맥2.png", "LP_01.png", "LP_02.png", "LP_03.png", "LP_04.png", "LP_05.jpg"], description: ["2학년 여름방학, 블렌더를 독학하자는 생각으로 방학 동안 매일 최소 두 시간 이상 공부하자는 목표를 세웠습니다. 그때 만들었던 아트웍과 2학기 중간에 짬을 내어 만든 아트웍을 모았습니다. 일부는 유데미와 유튜브의 튜토리얼 강의를 따라 제작했습니다."] },
};

export const addedProjectUrl = (folder: string, file: string) => `${root}/${folder}/${file}`;
