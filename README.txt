잔망루피 V1.1 — 핑구 V1.2 기반 독립 PWA

배포: GitHub 새 저장소 loopy-assistant 생성 → 압축을 풀고 내부 파일/폴더 전체를 저장소 최상단에 업로드(index.html이 최상단). Settings > Pages > Deploy from a branch > main > /(root) > Save. 예상 주소: https://ttori97.github.io/loopy-assistant/ (실제 배포 전 미확정). iPhone: Safari에서 해당 주소 > 공유 > 홈 화면에 추가.

시장 갱신: .github/workflows/market.yml 및 scripts/market.py 경로를 포함해야 합니다. ZIP의 기존 루트 파일도 보존했습니다. GitHub Actions > Market data > Run workflow. Yahoo Finance 지연/일봉 시세이며 실시간 거래소 피드가 아닙니다.

독립화: IndexedDB loopy-v1, localStorage loopy-retry/loopy-theme-v1/loopy-market-public, 별도 서비스워커 캐시 및 manifest ID. 핑구와 별개로 등록하고 사용하세요. 개인 데이터는 ZIP에 포함되지 않으며 자동 이전되지 않습니다. 같은 GitHub Pages origin을 사용하는 앱은 브라우저의 보안 경계가 같으므로 별도 origin 수준의 격리는 아닙니다.

디자인: 승인 시안 기반 핑크/화이트, 홈 헤더 이름 제거, 두 번째 첨부 사진을 앱 아이콘으로 리사이즈. 고해상도 투명 배경 정지 캐릭터 이미지 사용(일부 시간대는 포즈 공유). 기존 PIN/비밀번호 로그인 유지, 소셜 로그인은 추가하지 않음. 홈에 기존 메모 및 환율을 표시.

보안: 원본 암호화 및 PIN 로직 유지. 별도 보안 감사 미실시. 저장소 삭제/브라우저 정책에 대비하여 암호화 백업을 별도 보관하세요. 공개 저장소에 개인 정보/업무자료/비밀번호/백업 업로드 금지. 캐릭터 이미지 권리 확인 없이 공개 배포하지 마세요.

검증: JavaScript 문법, JSON 파싱, 서비스워커 파일 참조, 원본 데이터 파일 일치 확인. 이 환경의 브라우저 접근 정책으로 실제 화면·로그인 실행 검증은 완료하지 못했습니다. GitHub Pages 배포 및 아이폰 실기기 테스트 필요.

V1.1 업데이트: 캐릭터 4종 재제작 및 7개 기존 이미지 교체, 원본 종횡비 유지 CSS, 서비스워커 캐시 버전 갱신. IndexedDB 및 사용자 설정 키 변경 없음. 기존 저장소의 동일 경로에 덮어쓰기.


V1.2: Responsive desktop/tablet layout added.

V1.3: balanced PC dashboard and compact navigation; local data unchanged.

V1.4: Header text removed on non-home tabs. Added GitHub Actions workflow in .github/workflows for market data updates.
