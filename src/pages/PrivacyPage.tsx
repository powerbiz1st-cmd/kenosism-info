import { LegalLayout } from "@/components/site/legal-layout";

const MAIL = "kenosism.official@gmail.com";

export default function PrivacyPage() {
  return (
    <LegalLayout eyebrow="Privacy Policy" title="개인정보처리방침" effective="시행일: 2026년 12월 14일" path="/privacy.html">
      <p className="text-lg">Kenosism(이하 "회사")은 회사가 제공하는 모바일 앱 및 웹 서비스(이하 "서비스") 이용자의 개인정보를 중요하게 생각하며, 「개인정보 보호법」 등 관련 법령을 준수합니다.</p>
      <h2>1. 수집하는 개인정보</h2>
      <ul>
        <li>Google 등 소셜 계정 로그인 시: 이름, 이메일 주소, 프로필 사진</li>
        <li>서비스 이용 과정에서 자동 생성되는 정보: 기기 정보, 앱 사용 기록, 오류 로그</li>
        <li>문의 시: 이메일 주소 및 문의 내용</li>
      </ul>
      <h2>2. 이용 목적</h2>
      <ul>
        <li>회원 식별 및 로그인 등 서비스 제공</li>
        <li>서비스 개선, 오류 분석 및 고객 문의 응대</li>
        <li>부정 이용 방지 및 법령상 의무 이행</li>
      </ul>
      <h2>3. 보유 및 이용 기간</h2>
      <p>개인정보는 회원 탈퇴 또는 수집·이용 목적 달성 시 지체 없이 파기합니다. 단, 관련 법령에 따라 보관이 필요한 경우 해당 기간 동안 보관합니다.</p>
      <h2>4. 제3자 제공 및 처리 위탁</h2>
      <p>회사는 이용자의 동의 없이 개인정보를 제3자에게 판매하거나 제공하지 않습니다. 서비스 운영을 위해 Google(Firebase, Google Cloud) 등 클라우드 서비스를 이용할 수 있으며, 해당 사업자는 회사의 지시에 따라서만 정보를 처리합니다.</p>
      <h2>5. Google 사용자 데이터</h2>
      <p>Google API를 통해 받은 정보는 사용자에게 서비스 기능을 제공하는 목적으로만 사용하며, 광고 목적으로 사용하거나 제3자에게 이전하지 않습니다. 회사의 Google API 사용 및 데이터 이전은 <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener">Google API 서비스 사용자 데이터 정책</a>(제한적 사용 요건 포함)을 준수합니다.</p>
      <h2>6. 이용자의 권리</h2>
      <p>이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있으며, 아래 이메일로 요청하시면 지체 없이 조치합니다. 계정 및 데이터 삭제도 같은 방법으로 요청할 수 있습니다.</p>
      <h2>7. 아동의 개인정보</h2>
      <p>회사는 만 14세 미만 아동의 개인정보를 고의로 수집하지 않습니다.</p>
      <h2>8. 안전성 확보 조치</h2>
      <p>회사는 전송 구간 암호화(HTTPS), 접근 권한 최소화 등 개인정보 보호를 위한 기술적·관리적 조치를 취하고 있습니다.</p>
      <h2>9. 개인정보 보호책임자 및 문의</h2>
      <p>이메일: <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
      <h2>10. 방침 변경</h2>
      <p>본 방침이 변경되는 경우 이 페이지를 통해 공지합니다.</p>
    </LegalLayout>
  );
}
