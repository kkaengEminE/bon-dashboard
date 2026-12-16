# BON 포트폴리오 운영·인수인계

## 목적과 화면
개인 제작 게임, 웹 도구, 인터랙티브 실험을 소개한다. 가격·할인·구매 기능은 없다. 소개 → 공개 프로젝트 → 상세 설명과 플레이 → 목록 복귀 순서다.

공개 목록은 개발 중이 아니면서 테스트 URL이 있거나 완료된 항목이다. 개발 중은 해당 필터에서만 노출한다. 등록 URL은 공개 접근 성공을 보증하지 않는다. 로그인 제한과 서비스 중단은 별도 점검한다.

## 콘텐츠 기준
Supabase가 원본이며 src/lib/repoMetadata.ts가 카드·상세 제목/설명의 우선값이다. 저장소 식별자는 유지한다. 템플릿 제목은 프로젝트 이름으로 교정하며 미확인 기능은 만들지 않는다. 첫 화면은 public/previews의 실제 캡처를 사용한다.

개별 게임 문서는 캐릭터(역할·외형·색·동작), 세계관/스토리, 화면별 UI·UX, 조작, 진행/승패/분기, 에셋 경로, 구현 근거, 미확정 기획, 변경 기록을 포함한다. 구현과 미래 아이디어를 구분한다.

## 광고 연결
기본 비활성. ID가 없으면 광고 스크립트와 광고 자리는 표시되지 않는다.
GitHub Settings → Secrets and variables → Actions → Variables에 아래 값을 넣는다. 현재 CLI에 workflow 수정 권한이 없어 배포 YAML은 기존 상태를 유지했다. 활성화 시 .github/workflows/deploy.yml의 Build 단계 env에 아래 다섯 변수 각각을 NEXT_PUBLIC_ADSENSE_CLIENT: ${{ vars.NEXT_PUBLIC_ADSENSE_CLIENT }} 형태로 연결한 다음 재배포해야 한다. 변수 등록만으로는 활성화되지 않는다.

| 변수 | 값 |
| --- | --- |
| NEXT_PUBLIC_ADSENSE_ENABLED | true (승인·운영 설정 완료 후) |
| NEXT_PUBLIC_ADSENSE_CLIENT | ca-pub-로 시작하는 게시자 ID |
| NEXT_PUBLIC_ADSENSE_BANNER_SLOT | 하단 반응형 디스플레이 광고 단위 ID |
| NEXT_PUBLIC_ADSENSE_FEED_SLOT | 목록 9개마다 표시할 반응형 디스플레이 광고 ID |
| NEXT_PUBLIC_ADSENSE_DETAIL_SLOT | 상세 하단 반응형 디스플레이 광고 ID |

Google Ads가 아닌 AdSense에서 사이트 등록·승인을 진행한다. 자동 광고에서 앵커·전면 광고를 활성화한다. 상세 진입/복귀는 실제 링크 이동이다. Google이 노출 및 빈도를 결정하며 매 클릭 노출은 보장하지 않는다. 자체 강제 팝업은 없다.

활성화 전 개인정보 보호 및 메시지 설정, 필요한 동의 메시지, 실제 운영에 맞는 개인정보처리방침을 준비한다. ads.txt는 프로젝트 경로가 아닌 kkaengemine.github.io/ads.txt 루트에 AdSense가 제공한 레코드를 등록한다. 가짜 ID를 사용하지 않는다.

광고 차단·미충전에도 탐색이 동작해야 한다. 실제 광고를 테스트 클릭하지 않는다. [전면 광고 공식 안내](https://support.google.com/adsense/answer/16531962).

## 검증·배포
npm run build, npm run lint, node --test tests/*.test.cjs. main push로 Pages 배포. 기본/개발 중 필터, 상세 새로고침·복귀, 모바일·데스크톱을 확인한다. CLI 개인 계정 작업 후 cclss-9kiwoon으로 복구한다.
