# JARVIS Mk.4 ⚡

**JARVIS Mk.4**는 지형님의 개인 비서 웹앱입니다. 파일 하나(`index.html`)로 동작하고, **크롬 HTTPS 주소로 열면 진짜 앱처럼 홈 화면에 설치(PWA)**해서 **마이크 핸즈프리 연속 대화**와 **오프라인 실행**까지 쓸 수 있어요. (기존 Pickle 미니앱 `JARVIS`와 같은 파일이에요.)

## 🌐 웹에서 바로 쓰기 (GitHub Pages에 올린 뒤)

- 주소: `https://kdragonkid2.github.io/jarvis/` *(저장소 `kdragonkid2/jarvis`를 만들고 이 폴더를 push하면 열려요)*
- 휴대폰 크롬에서 주소를 열고 **📱 홈 화면에 앱 설치** 버튼(또는 주소창 ⋮ → **앱 설치** / **홈 화면에 추가**)을 누르면 홈 화면에 아크 리액터 아이콘이 생겨요.
- **핸즈프리 대화**: 마이크 권한을 허용한 뒤 콘솔의 **🔁 핸즈프리** 버튼을 누르면 `듣기 → 대답(TTS) → 다시 듣기`가 자동으로 반복돼요. 멈추려면 버튼을 다시 누르거나 **"핸즈프리 꺼"**, **"자비스 그만"**이라고 말하면 돼요.
- 아이폰 사파리: **공유** → **홈 화면에 추가** → **추가** (TTS·STT는 기기 지원에 따라 달라요)

> ⚠️ **Pickle 앱(미니앱 화면)이나 `file://`로 열면 마이크가 잠혀 있어요.** 이때는 `not-allowed` 오류를 반복 표시하지 않고 **한 번만 안내 배너**("피클 앱 안에서는 마이크가 잠겨 있어요 → 크롬 주소로 열거나 키보드 마이크를 눌러 주세요!")를 보여줘요. 마이크·핸즈프리·PWA 설치는 크롬 주소(HTTPS)에서 제대로 동작해요.

## 💻 내 컴퓨터에서 열기

1. 이 폴더의 `index.html`을 내려받습니다.
2. 크롬/엣지로 엽니다. (인터넷 없이 동작, 데이터는 브라우저 `localStorage`에 저장)
3. 마이크·설치 기능은 `file://`에서 제한되어 Chrome 주소(HTTPS 또는 `localhost`)에서 열어야 해요.

## 🚀 GitHub Pages + VS Code 연동 3줄 가이드

1. **수정**: VS Code에서 이 폴더의 `index.html`(또는 Pickle 미니앱 원본 `mini-apps/jarvis/index.html`)을 고치고 저장(`Ctrl+S`)합니다.
2. **올리기**: 터미널에서 `git add . && git commit -m "JARVIS 업데이트" && git push`를 실행합니다.
3. **확인**: 1~2분 뒤 `https://kdragonkid2.github.io/jarvis/`를 새로고침하면 바뀐 JARVIS가 열립니다. (서비스워커 `jarvis-mk4-cache-1`이 캐시를 갱신해요)

## ✨ 주요 기능 (Mk.4)

### 🆕 Mk.4 크롬 핸즈프리 음성 PWA 에디션
- **🎙 WebView `not-allowed` 스마트 감지 + 핸즈프리 연속 대화**: Pickle 앱 웹뷰처럼 마이크가 막힌 곳에서는 `not-allowed` / `service-not-allowed`를 감지해 로그를 도배하지 않고 **1회 안내 배너**로 깔끔하게 표시해요. 마이크 칩은 `🎙 마이크 잠김`으로 바뀌고 재시도 폭주도 막아요. 크롬/HTTPS에서 마이크가 허용되면 **🔁 핸즈프리** 토글로 `듣기 → 대답(TTS) → 다시 듣기` 루프를 돌려요. 버튼·`"핸즈프리 꺼"`·`"자비스 그만"`으로 언제든 해제, `"핸즈프리"`로 다시 켜기. `no-speech`는 조용히 다시 듣고, TTS를 꺼 둬도 루프가 돌아요.
- **🔊 목소리 튜닝 & 타자(스트리밍) HUD 연출**: `도구·설정`에서 **음성 속도(0.8~1.4x)**, **음높이(0.7~1.4)**, **한국어 보이스 선택**을 바꾸면 다음 답변부터 바로 적용돼요(`settings.ttsRate`/`ttsPitch`/`ttsVoice`). 자비스 답변은 콘솔에 **타닥타닥 타이핑되는 HUD 효과**(모션 축소 `prefers-reduced-motion` 설정 시 즉시 표시)로 나타나고, **실제 Web Audio "띠링/부팅" 효과음**을 켜고 끌 수 있어요(`settings.sfx`) — TTS가 안 나오는 웹뷰에서도 효과음은 들려요.
- **📱 PWA 홈 화면 앱 설치 UI**: `beforeinstallprompt`가 오는 크롬 HTTPS 환경에서는 **📲 홈 화면에 앱 설치** 버튼과 상태 칩이 나타나고, `file://`/미니앱 내부에서는 "크롬 주소로 열면 진짜 앱처럼 설치·마이크 사용 가능" 안내를 보여줘요. `manifest.webmanifest`·아이콘·`sw.js` 오프라인 캐시(`jarvis-mk4-cache-1`)까지 PWA 세트로 들어 있어요.

### 기존 기능 (Mk.1 ~ Mk.3)
- **콘솔 · 아크 리액터 HUD**: 상태(대기/듣는 중/말하는 중/집중)에 따라 빛과 회전이 바뀌는 SVG 아크 리액터, 시계, 상태 칩
- **기억·할 일·디데이**: 장기 기억, 할 일 체크, 디데이(D-Day) 등록/삭제
- **학습 엔진**: `"배워 질문 = 대답"`, 유사 질문 매칭, 자동 사실 학습(`"나는 ~ 좋아해"`, `"내 꿈은 ~"`), 오답 교정(`"틀렸어"`, `"그게 아니라 [정답]"`), 기본 지식 20선, IQ 레벨
- **퀴즈 · 루틴 매크로 · 성격 모드 4종**(표준·코치·해커·친구), 응원, 정보보호 팁
- **도구**: 집중 타이머(10/25/40분, 완료 차임), 계산기, 미니 암호 도구(시저·Base64), HUD 통계 게이지
- **백업**: JSON 백업/복원(Mk.4는 목소리 튜닝·효과음 설정 포함, v1·v3 백업과 하위호환), 전체 초기화

## 📁 파일 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | JARVIS Mk.4 전체 앱 (Pickle 미니앱 `mini-apps/jarvis/index.html`과 동일한 단일 파일) |
| `manifest.webmanifest` | PWA 앱 이름·색상(`#050b14`/`#22d3ee`)·아이콘·standalone 설정 |
| `sw.js` | 오프라인 캐시 서비스워커 (`jarvis-mk4-cache-1`, 페이지는 네트워크 우선·정적 파일은 캐시 우선) |
| `icons/icon-192.png` | 홈 화면 앱 아이콘 192px (아크 리액터) |
| `icons/icon-512.png` | 홈 화면 앱 아이콘 512px (아크 리액터) |
| `icons/apple-touch-icon.png` | 아이폰 홈 화면 아이콘 180px |
| `README.md` | 이 안내 문서 |

## 🔐 데이터 저장

모든 기억·할 일·디데이·설정·학습 두뇌·대화 기록은 서버가 아니라 이 기기의 브라우저 `localStorage`에만 저장돼요. 외부로 전송하는 코드는 없어요.
- `jarvis_v1_memories` · `jarvis_v1_tasks` · `jarvis_v1_ddays` · `jarvis_v1_settings` · `jarvis_v1_logs` · `jarvis_v3_brain`
- 설정 키 `jarvis_v1_settings`에 `ttsRate`(0.8~1.4) · `ttsPitch`(0.7~1.4) · `ttsVoice` · `sfx`가 추가됐어요(기존 저장값은 그대로 유지).

## 🛠 기술 스택

- 순수 HTML / CSS / JavaScript (프레임워크·빌드 도구 없음, 외부 스크립트·CDN 0개)
- 음성: 브라우저 `SpeechRecognition`(STT) + `speechSynthesis`(TTS, `ko-KR`), 효과음은 Web Audio API로 직접 합성
- PWA: `manifest.webmanifest` + `sw.js` + PNG 아이콘 (https/GitHub Pages에서만 서비스워커 등록)
