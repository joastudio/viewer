import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../site-chrome";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description:
    "좋아뷰어의 데이터 저장, 선택 기능, 오류 보고 처리 안내입니다.",
};

export const dynamic = "force-static";

const sections = [
  ["local", "기기에 저장하는 정보"],
  ["optional", "선택 기능"],
  ["ads", "광고와 결제"],
  ["crash", "오류 보고"],
  ["third-party", "제3자 서비스"],
  ["retention", "보관과 삭제"],
  ["contact", "문의"],
];

export default function PrivacyPage() {
  return (
    <main className="page-main">
      <SiteHeader />
      <header className="page-hero shell">
        <p className="eyebrow">시행일 2026년 11월 13일</p>
        <h1>개인정보 처리방침</h1>
        <p>
          좋아뷰어는 사용자가 직접 선택한 로컬 문서를 열람하는 Android
          앱입니다. 아래 내용은 앱이 저장하거나 선택적으로 처리하는 정보를
          설명합니다.
        </p>
      </header>

      <div className="document-layout shell">
        <nav className="document-nav" aria-label="개인정보 처리방침 목차">
          <span>목차</span>
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <article className="document-content">
          <div className="notice-box">
            핵심 열람 기능은 회원가입 없이 사용할 수 있으며, 사용자가 고른
            문서와 독서 기록은 기본적으로 기기 안에 보관됩니다. 좋아뷰어는
            사용자의 콘텐츠 파일 자체를 서버로 보내지 않습니다.
          </div>

          <section id="local">
            <h2>1. 기기에 저장하는 정보</h2>
            <ul>
              <li>사용자가 직접 연 책 파일의 읽기 권한과 선택한 책장·백업 폴더의 접근 권한 정보(SAF URI)</li>
              <li>독서 위치, 최근 기록, 북마크, 형광펜, 평가, 상태, 메모, 태그</li>
              <li>화면·뷰어·읽어주기(TTS)·백업 설정</li>
            </ul>
            <p>
              이 정보는 기본적으로 앱의 로컬 저장소에 보관됩니다. Android
              시스템 백업이 켜져 있으면 일반 설정과 앱 데이터 일부가 사용자의
              Android 백업에 포함될 수 있습니다. 새 기기로 복원한 경우 파일·폴더
              접근 권한은 다시 허용해야 합니다.
            </p>
          </section>

          <section id="optional">
            <h2>2. 선택 기능에서 처리하는 정보</h2>
            <ul>
              <li>
                앱 잠금을 직접 켜면 Android 시스템이 생체인증 또는 기기 PIN·패턴·비밀번호를 확인합니다. 좋아뷰어는 인증 결과만 받고 생체정보나 자격 증명을 수집·저장·전송하지 않습니다. 잠금 설정은 현재 설치에만 저장하며 백업·기기 이전에 포함하지 않습니다. 원본 파일과 캐시는 암호화하지 않습니다.
              </li>
              <li>
                직접 고른 폴더로 백업을 켠 경우 그 폴더를 제공하는 앱(파일 앱,
                클라우드 앱 등)에 백업 파일을 저장합니다.
              </li>
              <li>
                소설 본문을 길게 눌러 공유·웹 검색을 고르면 고른 글자(문단 또는
                그 일부)를 사용자가 고른 앱으로 넘깁니다. 공유에는 책 제목을
                제목으로 붙입니다. 좋아뷰어가 직접 외부로 전송하지 않으며, 웹
                검색은 기기의 검색 앱이 처리합니다.
              </li>
              <li>
                TTS는 기기에 설치된 음성 합성 엔진을 사용하며, 엔진에 따라
                텍스트 처리 방식과 네트워크 사용 여부가 다를 수 있습니다.
              </li>
              <li>
                책 정보 화면의 <code>웹에서 찾기</code>에서 사이트(나무위키·네이버)를
                고르면 책 제목으로 검색한 페이지를 브라우저에서 엽니다. 제목은
                브라우저를 거쳐 고른 사이트로만 전달되며, 좋아뷰어가 직접 외부로
                전송하지 않습니다.
              </li>
              <li>
                실험적 음성·얼굴 제어는 사용자가 뷰어에서 직접 켤 때만
                마이크·카메라 권한을 요청합니다. 음성은 좋아뷰어가 저장하지
                않지만 기기의 음성 인식 서비스에 따라 네트워크에서 처리될 수
                있습니다. 얼굴 프레임은 기기에서만 처리하며 앱이 표시하거나
                저장·전송하지 않습니다. 뷰어가 백그라운드로 가면 두 입력을
                중지합니다. 기능을 켜지 않으면 권한을 요청하지 않습니다.
              </li>
            </ul>
          </section>

          <section id="ads">
            <h2>3. 광고와 결제</h2>
            <p>
              좋아뷰어는 광고와 인앱 결제를 제공하지 않습니다. 광고 식별자와
              구매 토큰을 수집하거나 전송하지 않습니다.
            </p>
          </section>

          <section id="crash">
            <h2>4. 오류 보고</h2>
            <p>
              오류 보고를 켜면 앱이 예기치 않게 종료되거나 파일을 읽는 등의
              작업이 실패할 때 Firebase Crashlytics로 오류 정보를 보낼 수 있습니다.
            </p>
            <ul>
              <li>오류가 발생한 코드 위치(스택 트레이스)</li>
              <li>기기 모델, Android 버전, 앱 버전</li>
              <li>앱 설치마다 생성되는 식별자</li>
            </ul>
            <p>
              파일 경로, 문서 URI, 책 제목, 독서 기록, 메모, 계정 정보는 오류
              보고에 전송하지 않습니다. 사용자 계정을 식별하는 ID도 설정하지
              않습니다. 좋아뷰어가 책 제목을 직접 외부로 전송하는 기능은
              없습니다. 2장의 공유·웹 검색은 사용자가 고른 앱·브라우저가
              처리합니다.
            </p>
            <p>
              설정에서 <code>오류 보고 보내기</code>를 끄면 앱이 직접 기록하는
              오류 보고를 즉시 중단합니다. 열람 기능은 그대로 사용할 수 있습니다.
              이미 시작된 전송은 취소되지 않을 수 있습니다.
            </p>
            <p>
              다음 실행 때 기기에 남아 있는 미전송 보고서의 삭제를 요청합니다.
              오류 보고를 다시 켜면 앱을 시작할 때 미전송 보고서가 없음을 확인한 뒤
              새 오류 보고를 재개합니다. 확인에 실패하면 계속 전송을 보류합니다.
            </p>
            <details lang="en">
              <summary>Error reporting preferences</summary>
              <p>
                Turning off <strong>Send error reports</strong> immediately stops
                the app from recording reports directly. You can still use all
                reading features. Transfers already in progress may continue.
              </p>
              <p>
                On the next launch, the app asks Firebase Crashlytics to delete
                unsent reports stored on your device. If you turn reporting back
                on, the app resumes reporting new errors only after confirming
                at startup that there are no pending reports. If the check fails,
                sending stays on hold.
              </p>
            </details>
          </section>

          <section id="third-party">
            <h2>5. 제3자 서비스</h2>
            <ul>
              <li>Firebase Crashlytics(오류 보고를 켠 경우)</li>
              <li>
                Google ML Kit(얼굴 인식을 켠 경우): 얼굴 영상은 기기에서만
                처리합니다. 다만 ML Kit가 진단과 사용 분석을 위해 설치
                식별자와 기기·앱 정보를 Google에 보낼 수 있습니다.
              </li>
              <li>사용자가 선택한 파일·폴더를 제공하는 앱(Android DocumentsProvider)</li>
              <li>기기에 설치된 TTS 엔진</li>
            </ul>
            <p>각 서비스의 데이터 처리에는 해당 제공자의 정책이 함께 적용됩니다.</p>
            <details lang="en">
              <summary>Face controls and Google ML Kit</summary>
              <p>
                Google ML Kit (when face controls are enabled): camera frames are
                processed only on your device. However, ML Kit may send an
                installation identifier and device and app information to Google
                for diagnostics and usage analytics.
              </p>
            </details>
          </section>

          <section id="retention">
            <h2>6. 보관과 삭제</h2>
            <p>
              앱 삭제 또는 Android 설정의 앱 데이터 삭제로 로컬 데이터를
              제거할 수 있습니다. 직접 고른 폴더에 만든 백업 파일은 사용자가
              해당 저장소에서 직접 삭제해야 합니다.
            </p>
            <p>
              앱에서 책 파일을 지워도 그 책의 읽기 기록(진도·읽기 상태·평가·북마크·태그·메모)은
              기기에 남습니다. 같은 파일을 다시 넣으면 기록이 이어집니다. 남은
              기록은 설정 &gt; 책장과 책 정보 &gt; 파일이 없는 책 기록 정리에서
              지울 수 있습니다.
            </p>
          </section>

          <section id="contact">
            <h2>7. 문의</h2>
            <p>
              오류 제보와 개인정보 문의 방법은 <a href={`${basePath}/support.html`}>지원 페이지</a>에서
              확인할 수 있습니다. 개인정보가 포함된 내용은 공개 이슈에
              작성하지 말고 Google Play 앱 정보에 표시된 개발자 연락처를
              이용해 주세요.
            </p>
          </section>
        </article>
      </div>
      <SiteFooter />
    </main>
  );
}
