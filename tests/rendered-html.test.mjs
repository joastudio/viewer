import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../dist/client/", import.meta.url);

async function readOutput(name) {
  return readFile(new URL(name, outputRoot), "utf8");
}

test("GitHub Pages 경로를 포함한 소개 페이지를 생성한다", async () => {
  const html = await readOutput("index.html");

  assert.match(html, /<title>좋아뷰어 — 내 파일을 내 책장처럼<\/title>/);
  assert.match(html, /Android 만화·소설 뷰어/);
  assert.match(html, /href="\/viewer\/privacy\.html"/);
  assert.match(html, /src="\/viewer\/app-icon\.png"/);
  assert.match(html, /href="\/viewer\/guide\.html"/);
  assert.match(html, /파일 구성 가이드 보기/);
  assert.match(html, /<span>언제 어디서나,<\/span>/);
  assert.match(html, /<span>쉽고 편하게\.<\/span>/);
  // 앱 개편에 맞춘 실제 스크린샷과 마스코트 장면을 쓴다.
  assert.match(html, /src="\/viewer\/screens\/library\.webp"/);
  assert.match(html, /src="\/viewer\/bedtime-scene\.webp"/);
  assert.match(html, /누워서 읽기 편하게\./);
  assert.doesNotMatch(html, /여백과 밝기를 작품마다/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);

  const staticAssetPaths = [
    ...html.matchAll(/(?:href|src)="(\/viewer\/_next\/[^"]+)"/g),
  ].map((match) => match[1].replace("/viewer/", ""));

  assert.ok(staticAssetPaths.length > 0);
  await Promise.all(
    staticAssetPaths.map((path) => access(new URL(path, outputRoot))),
  );
});

test("공개 가이드와 개인정보 처리방침, 지원 페이지를 생성한다", async () => {
  const [guide, privacy, support] = await Promise.all([
    readOutput("guide.html"),
    readOutput("privacy.html"),
    readOutput("support.html"),
  ]);

  assert.match(guide, /<title>파일 구성 가이드 \| 좋아뷰어<\/title>/);
  assert.match(guide, /내 웹툰\//);
  assert.match(guide, /내 소설\.zip/);
  assert.match(guide, /전체\.txt/);
  assert.match(guide, /1부\.txt/);
  assert.match(guide, /2부\.txt/);
  assert.match(guide, /status: reading/);
  assert.match(guide, /모든 필드는 선택 사항입니다/);
  assert.match(guide, /적지 않은 항목은 앱에 저장된 값이 그대로 유지되고/);
  assert.match(guide, /ComicInfo\.xml/);
  // readme 쓰기 동작이 앱과 어긋나지 않게 한다(앱 커밋 8a615fe).
  assert.match(guide, /바꾼 책 정보를 readme\.txt에 저장/);
  // 온라인 표지 가져오기는 앱에서 보류됐다(앱 커밋 5262078).
  assert.doesNotMatch(guide, /온라인에서 가져온 표지/);
  assert.doesNotMatch(guide, /다시\s+압축파일 안에 쓰지는 않습니다/);
  assert.match(privacy, /개인정보 처리방침/);
  assert.match(privacy, /시행일 2026년 11월 13일/);
  assert.match(privacy, /광고와 인앱 결제를 제공하지 않습니다/);
  assert.doesNotMatch(privacy, /Google Mobile Ads|Google Play Billing|User Messaging Platform/);
  assert.doesNotMatch(support, /광고 ID|구매 기록/);
  // 앱이 실제로 전송하는 항목은 공개 방침에 반드시 남아 있어야 한다.
  // Play Data Safety 선언과 어긋나면 정책 위반이므로 회귀를 테스트로 막는다.
  assert.match(privacy, /Firebase Crashlytics/);
  assert.match(privacy, /오류 보고/);
  // 1.16.0부터 MangaDex 검색을 지우고 브라우저 검색 바로가기로 바꿨다(앱 커밋 562d577e, ADR-0024 §7).
  // 앱이 책 제목을 직접 보내지 않으므로 공개 방침과 가이드에도 남기지 않는다.
  assert.doesNotMatch(privacy, /MangaDex|온라인 정보 가져오기/);
  assert.doesNotMatch(guide, /MangaDex|온라인 정보 가져오기/);
  assert.match(privacy, /웹에서 찾기/);
  // 1.13.0부터 Google Drive 직접 연동이 없다(앱 ADR-0030).
  assert.doesNotMatch(privacy, /Google Drive|Drive 백업/);
  // 1.0.0부터 Google Books 조회를 중단했다(앱 커밋 ae588ba, ADR-0024 §6).
  assert.doesNotMatch(privacy, /Google Books/);
  assert.doesNotMatch(guide, /Google\s+Books/);
  assert.match(privacy, /보관과 삭제/);
  assert.match(support, /무엇을 도와드릴까요/);
  assert.match(support, /책장 폴더 관리/);
  assert.match(privacy, /책장과 책 정보/);
  assert.match(support, /viewer\/issues\/new/);
  assert.match(support, /개인정보를 적지/);
  // PDF(앱 1.3.0)와 암호 ZIP·7z 입력(앱 1.0.1)을 지원한다. RAR·PDF 암호는 열지 못한다.
  assert.doesNotMatch(support, /PDF와 EPUB은 지원하지 않습니다/);
  assert.doesNotMatch(support, /암호가 걸린 압축 파일은 지원하지 않으며/);
  assert.doesNotMatch(guide, /암호가 걸린 압축파일은 지원하지 않으며/);
  assert.match(support, /7z·CB7, PDF, TXT를 지원합니다/);
  assert.match(support, /기능 제안/);
  // Play Data Safety 의 데이터 삭제 URL 요건: 앱 이름, 삭제 단계, 보관 기간이
  // 모두 이 페이지에 있어야 한다.
  assert.match(support, /데이터 삭제 요청/);
  assert.match(support, /좋아뷰어\(Joa Viewer\)/);
  assert.match(support, /joastudio\.app@gmail\.com/);
  assert.match(support, /90일/);
});

test("필수 공개 자산을 포함한다", async () => {
  await Promise.all([
    access(new URL(".nojekyll", outputRoot)),
    access(new URL("app-icon.png", outputRoot)),
    access(new URL("og.png", outputRoot)),
    access(new URL("bedtime-scene.webp", outputRoot)),
    ...["library", "cover-intro", "folder-library", "book-detail", "webtoon-viewer", "manga-viewer", "text-viewer", "tts-playback", "viewer-settings"].map(
      (name) => access(new URL(`screens/${name}.webp`, outputRoot)),
    ),
    access(new URL("404.html", outputRoot)),
  ]);
});

test("오류 보고 중단과 재개 조건을 한글과 영어로 안내한다", async () => {
  const privacy = (await readOutput("privacy.html")).replace(/\s+/g, " ");
  assert.match(privacy, /다음 실행 때.*삭제를 요청합니다/);
  assert.match(privacy, /미전송 보고서가 없음을 확인한 뒤/);
  assert.match(privacy, /이미 시작된 전송은 취소되지 않을 수 있습니다/);
  assert.match(privacy, /no pending reports/);
  assert.match(privacy, /already in progress/);
});

// 얼굴 영상은 기기 밖으로 나가지 않지만 ML Kit 가 진단·사용 분석용 식별자를 보낼 수 있다(앱 런북 §10.4).
test("얼굴 인식을 켰을 때의 ML Kit 수집을 한글과 영어로 안내한다", async () => {
  const privacy = (await readOutput("privacy.html")).replace(/\s+/g, " ");
  assert.match(privacy, /Google ML Kit\(얼굴 인식을 켠 경우\)/);
  assert.match(privacy, /설치 식별자와 기기·앱 정보를 Google에 보낼 수 있습니다/);
  assert.match(privacy, /Google ML Kit \(when face controls are enabled\)/);
  assert.match(privacy, /installation identifier and device and app information to Google/);
});
