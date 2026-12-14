import { LegalLayout } from "@/components/site/legal-layout";

const MAIL = "kenosism.official@gmail.com";

export default function TermsPage() {
  return (
    <LegalLayout eyebrow="Terms of Service" title="이용약관" effective="시행일: 2026년 12월 14일" path="/terms.html">
      <h2 className="!mt-0 !border-0 !pt-0">제1조 (목적)</h2>
      <p>본 약관은 KENOSISM(이하 "회사")이 제공하는 모바일 앱 및 웹 서비스(이하 "서비스")의 이용 조건과 절차, 회사와 이용자의 권리·의무를 규정합니다.</p>
      <h2>제2조 (약관의 효력)</h2>
      <p>이용자는 서비스를 이용함으로써 본 약관에 동의한 것으로 봅니다. 회사는 필요 시 약관을 변경할 수 있으며, 변경 내용은 이 페이지에 공지합니다.</p>
      <h2>제3조 (이용자의 의무)</h2>
      <ul>
        <li>타인의 정보를 도용하거나 허위 정보를 등록해서는 안 됩니다.</li>
        <li>서비스의 정상적인 운영을 방해하거나 관련 법령을 위반하는 행위를 해서는 안 됩니다.</li>
      </ul>
      <h2>제4조 (서비스의 변경 및 중단)</h2>
      <p>회사는 운영상·기술상 필요에 따라 서비스의 전부 또는 일부를 변경하거나 중단할 수 있습니다.</p>
      <h2>제5조 (책임의 제한)</h2>
      <p>회사는 천재지변, 이용자의 귀책사유 등 회사의 고의 또는 과실이 없는 사유로 발생한 손해에 대해 책임을 지지 않습니다.</p>
      <h2>제6조 (문의)</h2>
      <p>이메일: <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
    </LegalLayout>
  );
}
