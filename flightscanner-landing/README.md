# Flightscanner 랜딩페이지

Kyle Skelly의 튜토리얼 "Claude + Blender + Seedance 2.5 = Insane Websites"(1:38–4:42, 컨셉 1)를 따라 만든 스크롤 연동 랜딩페이지입니다. 튜토리얼의 Higgsfield 플러그인 자리에 Artlist for Blender 애드온과 Artlist를 썼습니다.

## 튜토리얼 단계와 여기서 한 일

| 튜토리얼 | 여기서 한 일 | 결과물 |
|---|---|---|
| 기본 큐브 삭제 후 플러그인 Scene builder에 프롬프트 입력 | 애드온 Scene builder에 같은 프롬프트를 넣고 Build (`blender/01_build_scene.py`) | `blender/out/jet_london_blockout.blend` |
| (튜토리얼에는 없음) | 카메라가 날개를 뚫고 지나가서 경로만 날개 위로 수정 (`blender/03_fix_camera_path.py`) | 같은 파일 |
| Output 1080p, Video, MP4 후 Viewport Render Animation | 같은 설정으로 내보내기 (`blender/02_playblast.py`) | `blender/out/blocking_0001-0240.mp4` |
| 블로킹 영상을 Claude에게 주고 초 단위 Seedance 2.5 프롬프트 받기 | 블로킹 영상을 프레임으로 읽고 같은 형식으로 작성 | `prompts/seedance_prompt.txt` |
| Seedance 2.5, 10초, 16:9, 1080p로 생성 | Artlist의 Seedance 2.5로 480p 초안을 먼저 만들고, 같은 테이크를 1080p로 렌더 | `video/draft_480p.mp4`, `video/final_1080p.mp4` |
| 스크롤하면 창을 빠져나가 빅벤이 드러나는 사이트 | 스크롤 위치에 영상 시간을 연결한 페이지 | `site/index.html` |

Scene builder 프롬프트(튜토리얼 화면 그대로):

> Design me a scene with a private jet thats overlooking big ben london city skyline. Keep it low poly and simple, its just for blocking. 10 second long. Camera should pan out of the window and then down at the city scape to reveal big ben.

## 보기

라이브: [London](https://songch9511.github.io/ai-creation/flightscanner-landing/site/) · [Tokyo](https://songch9511.github.io/ai-creation/flightscanner-landing/site/?to=tokyo)

내 컴퓨터에서 볼 때는 `site/` 폴더를 웹 서버로 열어야 합니다(파일을 직접 열면 영상 미리 받기가 동작하지 않아 스크롤이 덜 부드럽습니다).

```bash
python3 -m http.server 4173 --directory site
```

## 영상 교체

새 영상을 받으면 아래 명령으로 페이지용 파일 세 개(`hero-scrub.mp4`, `hero-poster.jpg`, `skyline.jpg`)를 다시 만듭니다. 둘째 인자는 세로 해상도입니다.

```bash
sh tools/build_assets.sh video/final_1080p.mp4 1080
```

## 컨셉 2 (Tokyo)

튜토리얼 4:50–5:20의 두 번째 컨셉입니다. 창문 밖 구름 위로 솟은 산을 보여 주고, 아래로 틸트해 구름 사이로 땅이 보인 뒤 흰색으로 사라집니다. 튜토리얼의 목적지는 Oregon이지만 여기서는 Japan(Tokyo)으로 바꿨습니다(생성된 산이 후지산을 닮았습니다).

| 단계 | 결과물 |
|---|---|
| Scene builder 프롬프트 | `prompts/scene_prompt_concept2.txt` |
| 블록아웃 | `blender/out2/mountain_clouds_blockout.blend` |
| 블로킹 영상(페이드용 판의 투명도가 보이도록 Material Preview 셰이딩) | `blender/out2/blocking_0001-0240.mp4` |
| Seedance 2.5 프롬프트 | `prompts/seedance_prompt_concept2.txt` |
| 영상 | `video/concept2_draft_480p.mp4`, `video/concept2_final_1080p.mp4` |

## 목적지 전환

페이지는 `site/index.html` 하나입니다. 예약 카드의 Destination에서 London 또는 Tokyo를 고르면 스크롤 위치는 그대로 둔 채 영상, 낮/밤 테마, 국기, 아래 "Experience ..." 섹션, 제목이 함께 바뀝니다. `?to=tokyo`로 열면 처음부터 Tokyo로 시작합니다.

목적지는 `index.html` 머리의 `window.TRIPS`에 한 항목씩 적습니다.

| 값 | 뜻 |
|---|---|
| `film`, `poster`, `still` | 스크롤용 영상, 첫 화면 이미지, 아래 섹션 배경 |
| `uiIn` | 카메라가 창틀을 벗어나 내비게이션과 예약 카드가 나타나는 스크롤 구간(0–1) |
| `whiteOut` | 구름으로 끝나는 영상을 흰색으로 덮는 스크롤 구간(없으면 생략) |
| `day` | 밝은 테마 사용 여부 |

영상 교체는 셋째 인자로 목적지의 assets 하위 폴더를 주고, 아래 섹션 배경으로 쓸 장면의 시간을 `SKYLINE_AT`으로 지정합니다.

```bash
SKYLINE_AT=1.5 sh tools/build_assets.sh video/concept2_final_1080p.mp4 1080 tokyo
```
