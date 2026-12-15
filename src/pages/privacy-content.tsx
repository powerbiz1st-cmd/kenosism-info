import type { ReactNode } from "react";

// The privacy policy in every language SoundCoach ships in (app/src/main/res/xml/locales_config.xml).
// Korean is the original; the others are translations of it. Feature and button names follow the
// app's own translations (assets/i18n/<lang>.json), so users can find "Erase all settings" etc.

export const MAIL = "kenosism.official@gmail.com";
const GOOGLE_POLICY = "https://developers.google.com/terms/api-services-user-data-policy";

export type Section = { h: string; p?: ReactNode; ul?: string[]; soundcoach?: boolean };
export type Policy = {
  code: LangCode;
  htmlLang: string;
  label: string;
  title: string;
  effective: string;
  intro: string;
  sections: Section[];
  note?: string;
  home: string;
};

export const LANGS = ["ko", "en", "es", "pt", "id", "ja"] as const;
export type LangCode = (typeof LANGS)[number];

const mail = <a href={`mailto:${MAIL}`}>{MAIL}</a>;
const policyLink = (text: string) => (
  <a href={GOOGLE_POLICY} target="_blank" rel="noopener">
    {text}
  </a>
);

export const POLICIES: Record<LangCode, Policy> = {
  ko: {
    code: "ko",
    htmlLang: "ko",
    label: "한국어",
    title: "개인정보처리방침",
    effective: "시행일: 2026년 12월 14일",
    intro: 'KENOSISM(이하 "회사")은 회사가 제공하는 모바일 앱 및 웹 서비스(이하 "서비스") 이용자의 개인정보를 중요하게 생각하며, 「개인정보 보호법」 등 관련 법령을 준수합니다.',
    sections: [
      { h: "1. 수집하는 개인정보", ul: ["Google 등 소셜 계정 로그인 시: 이름, 이메일 주소, 프로필 사진", "서비스 이용 과정에서 자동 생성되는 정보: 기기 정보, 앱 사용 기록, 오류 로그", "문의 시: 이메일 주소 및 문의 내용"] },
      { h: "2. 이용 목적", ul: ["회원 식별 및 로그인 등 서비스 제공", "서비스 개선, 오류 분석 및 고객 문의 응대", "부정 이용 방지 및 법령상 의무 이행"] },
      { h: "3. 보유 및 이용 기간", p: "개인정보는 회원 탈퇴 또는 수집·이용 목적 달성 시 지체 없이 파기합니다. 단, 관련 법령에 따라 보관이 필요한 경우 해당 기간 동안 보관합니다." },
      { h: "4. 제3자 제공 및 처리 위탁", p: "회사는 이용자의 동의 없이 개인정보를 제3자에게 판매하거나 제공하지 않습니다. 서비스 운영을 위해 Google(Firebase, Google Cloud) 등 클라우드 서비스를 이용할 수 있으며, 해당 사업자는 회사의 지시에 따라서만 정보를 처리합니다." },
      { h: "5. Google 사용자 데이터", p: <>Google API를 통해 받은 정보는 사용자에게 서비스 기능을 제공하는 목적으로만 사용하며, 광고 목적으로 사용하거나 제3자에게 이전하지 않습니다. 회사의 Google API 사용 및 데이터 이전은 {policyLink("Google API 서비스 사용자 데이터 정책")}(제한적 사용 요건 포함)을 준수합니다.</> },
      {
        h: "6. 앱별 안내: SoundCoach",
        soundcoach: true,
        p: "SoundCoach(Android 앱)는 위 1항의 정보를 수집하지 않습니다. 앱이 다루는 정보와 처리 방식은 다음과 같습니다.",
        ul: [
          "마이크: 소리 크기·주파수·음정을 재기 위해 마이크 입력을 사용합니다. 소리는 기기 안에서 실시간으로 분석만 하고, 녹음하거나 저장·전송하지 않습니다. 마이크 권한은 사운드체크·모니터링·튜너를 처음 사용할 때 요청하며, 언제든 기기 설정에서 거부할 수 있습니다.",
          "공연 중 모니터링: 화면이 꺼져도 측정을 이어가기 위해 포그라운드 서비스로 마이크를 사용하며, 이 동안에는 알림이 표시됩니다. 경고는 진동과 알림으로만 전달합니다.",
          "인터넷: 앱에 인터넷 권한이 없어 어떤 정보도 회사나 제3자에게 전송되지 않습니다. 광고·분석 도구도 사용하지 않습니다.",
          "세팅 정보: 이용자가 입력한 믹서 형태, 마이크·악기 이름과 볼륨 위치 등은 기기 안에만 저장됩니다. 기기의 Android 백업이 켜져 있으면 이 정보가 이용자 본인의 Google 계정 백업에 포함될 수 있으며, 회사는 이 백업에 접근할 수 없습니다.",
          '삭제: 앱 설정의 "모든 세팅 지우기" 또는 앱 삭제로 기기에 저장된 정보를 모두 지울 수 있습니다. 계정을 만들지 않으므로 별도의 계정 삭제 절차는 없습니다.',
          "언어: 앱은 한국어, English, Español, Português (Brasil), Bahasa Indonesia, 日本語를 지원하며, 이 방침도 같은 언어로 제공합니다.",
        ],
      },
      { h: "7. 이용자의 권리", p: "이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있으며, 아래 이메일로 요청하시면 지체 없이 조치합니다. 계정 및 데이터 삭제도 같은 방법으로 요청할 수 있습니다." },
      { h: "8. 아동의 개인정보", p: "회사는 만 14세 미만 아동의 개인정보를 고의로 수집하지 않습니다." },
      { h: "9. 안전성 확보 조치", p: "회사는 전송 구간 암호화(HTTPS), 접근 권한 최소화 등 개인정보 보호를 위한 기술적·관리적 조치를 취하고 있습니다." },
      { h: "10. 개인정보 보호책임자 및 문의", p: <>이메일: {mail}</> },
      { h: "11. 방침 변경", p: "본 방침이 변경되는 경우 이 페이지를 통해 공지합니다." },
    ],
    home: "← 홈으로",
  },

  en: {
    code: "en",
    htmlLang: "en",
    label: "English",
    title: "Privacy Policy",
    effective: "Effective: December 14, 2026",
    intro: 'KENOSISM ("we" or "the Company") values the personal information of the people who use our mobile apps and web services (the "Services") and complies with applicable laws, including the Personal Information Protection Act of the Republic of Korea.',
    sections: [
      { h: "1. Information we collect", ul: ["When you sign in with a social account such as Google: your name, email address and profile picture", "Information generated automatically while you use the Services: device information, app usage records and error logs", "When you contact us: your email address and the content of your inquiry"] },
      { h: "2. How we use it", ul: ["To identify members and provide the Services, such as signing in", "To improve the Services, analyze errors and answer inquiries", "To prevent misuse and meet our legal obligations"] },
      { h: "3. How long we keep it", p: "We delete personal information without delay when you close your account or once the purpose for which it was collected has been fulfilled. Where the law requires us to keep it, we keep it for the required period." },
      { h: "4. Sharing and service providers", p: "We do not sell or provide your personal information to third parties without your consent. To run the Services we may use cloud services such as Google (Firebase, Google Cloud); these providers process information only on our instructions." },
      { h: "5. Google user data", p: <>Information received through Google APIs is used only to provide features of the Services to you. It is not used for advertising and is not transferred to third parties. Our use and transfer of information received from Google APIs adheres to the {policyLink("Google API Services User Data Policy")}, including the Limited Use requirements.</> },
      {
        h: "6. App-specific notice: SoundCoach",
        soundcoach: true,
        p: "SoundCoach (Android app) does not collect any of the information listed in section 1. Here is what the app handles and how.",
        ul: [
          "Microphone: the app uses microphone input to measure loudness, frequency and pitch. Sound is analyzed in real time on your device only. It is never recorded, stored or transmitted. The app asks for microphone permission the first time you use Sound check, Monitoring or Tuner, and you can deny it at any time in your device settings.",
          "Monitoring during a show: to keep measuring while the screen is off, the app uses the microphone in a foreground service and shows a notification while it runs. Alerts are delivered only by vibration and notifications.",
          "Internet: the app has no internet permission, so no information is sent to us or to any third party. It uses no advertising or analytics tools.",
          "Your setup: the mixer type, mic and instrument names, volume positions and other details you enter are stored only on your device. If Android backup is turned on, this information may be included in your own Google account backup. We cannot access that backup.",
          'Deletion: you can erase everything stored on the device with "Erase all settings" in the app\'s Settings, or by uninstalling the app. The app has no accounts, so there is no separate account deletion process.',
          "Languages: the app is available in Korean, English, Spanish, Portuguese (Brazil), Indonesian and Japanese, and this policy is provided in the same languages.",
        ],
      },
      { h: "7. Your rights", p: "You may at any time ask to access, correct or delete your personal information, or to stop its processing. Email us at the address below and we will act without delay. You can ask us to delete your account and data the same way." },
      { h: "8. Children", p: "We do not knowingly collect personal information from children under 14." },
      { h: "9. Security", p: "We take technical and administrative measures to protect personal information, such as encryption in transit (HTTPS) and keeping access rights to a minimum." },
      { h: "10. Privacy officer and contact", p: <>Email: {mail}</> },
      { h: "11. Changes to this policy", p: "If this policy changes, we will announce it on this page." },
    ],
    note: "This translation is provided for your convenience. If it differs from the Korean version, the Korean version prevails.",
    home: "← Home",
  },

  es: {
    code: "es",
    htmlLang: "es",
    label: "Español",
    title: "Política de privacidad",
    effective: "Vigente desde: 14 de diciembre de 2026",
    intro: 'KENOSISM (en adelante, "la Empresa") valora la información personal de quienes usan sus aplicaciones móviles y servicios web (en adelante, los "Servicios") y cumple las leyes aplicables, incluida la Ley de Protección de Información Personal de la República de Corea.',
    sections: [
      { h: "1. Información que recopilamos", ul: ["Al iniciar sesión con una cuenta social como Google: nombre, dirección de correo electrónico y foto de perfil", "Información generada automáticamente al usar los Servicios: información del dispositivo, registros de uso de la app y registros de errores", "Al contactarnos: dirección de correo electrónico y contenido de la consulta"] },
      { h: "2. Para qué la usamos", ul: ["Identificar a los usuarios y prestar los Servicios, como el inicio de sesión", "Mejorar los Servicios, analizar errores y responder consultas", "Prevenir usos indebidos y cumplir obligaciones legales"] },
      { h: "3. Plazo de conservación", p: "Eliminamos la información personal sin demora cuando el usuario da de baja su cuenta o cuando se cumple la finalidad para la que se recopiló. Si la ley exige conservarla, la guardamos durante el plazo correspondiente." },
      { h: "4. Cesión a terceros y proveedores", p: "No vendemos ni cedemos información personal a terceros sin el consentimiento del usuario. Para operar los Servicios podemos usar servicios en la nube como Google (Firebase, Google Cloud); estos proveedores tratan la información solo siguiendo nuestras instrucciones." },
      { h: "5. Datos de usuario de Google", p: <>La información recibida a través de las API de Google se usa únicamente para ofrecer al usuario funciones de los Servicios. No se usa con fines publicitarios ni se transfiere a terceros. El uso y la transferencia de la información recibida de las API de Google cumplen la {policyLink("Política de Datos del Usuario de los Servicios de las API de Google")}, incluidos los requisitos de Uso Limitado.</> },
      {
        h: "6. Aviso específico de la app: SoundCoach",
        soundcoach: true,
        p: "SoundCoach (app para Android) no recopila ninguna de la información indicada en la sección 1. Esto es lo que maneja la app y cómo lo hace.",
        ul: [
          "Micrófono: la app usa la entrada del micrófono para medir el volumen, la frecuencia y la afinación. El sonido se analiza en tiempo real solo dentro del dispositivo; nunca se graba, se almacena ni se transmite. El permiso de micrófono se solicita la primera vez que se usa Prueba de sonido, Monitoreo o Afinador, y se puede denegar en cualquier momento desde los ajustes del dispositivo.",
          "Monitoreo durante el evento: para seguir midiendo con la pantalla apagada, la app usa el micrófono mediante un servicio en primer plano y muestra una notificación mientras está activo. Las alertas se envían solo por vibración y notificaciones.",
          "Internet: la app no tiene permiso de acceso a internet, por lo que no se envía ninguna información a la Empresa ni a terceros. Tampoco usa herramientas de publicidad ni de análisis.",
          "Configuración: el tipo de mezcladora, los nombres de micrófonos e instrumentos, las posiciones de volumen y otros datos que ingrese el usuario se guardan solo en el dispositivo. Si la copia de seguridad de Android está activada, esta información puede incluirse en la copia de seguridad de la propia cuenta de Google del usuario. La Empresa no puede acceder a esa copia.",
          'Eliminación: toda la información guardada en el dispositivo se puede borrar con "Borrar todos los ajustes" en Ajustes de la app o desinstalando la app. La app no usa cuentas, por lo que no hay un proceso aparte para eliminar una cuenta.',
          "Idiomas: la app está disponible en coreano, inglés, español, portugués (Brasil), indonesio y japonés, y esta política se ofrece en los mismos idiomas.",
        ],
      },
      { h: "7. Derechos del usuario", p: "El usuario puede solicitar en cualquier momento el acceso, la rectificación o la eliminación de su información personal, o la suspensión de su tratamiento, escribiendo al correo indicado abajo; actuaremos sin demora. La eliminación de la cuenta y de los datos se puede solicitar de la misma forma." },
      { h: "8. Menores de edad", p: "No recopilamos intencionalmente información personal de menores de 14 años." },
      { h: "9. Medidas de seguridad", p: "Aplicamos medidas técnicas y administrativas para proteger la información personal, como el cifrado en tránsito (HTTPS) y la reducción al mínimo de los permisos de acceso." },
      { h: "10. Responsable de privacidad y contacto", p: <>Correo electrónico: {mail}</> },
      { h: "11. Cambios en esta política", p: "Si esta política cambia, lo anunciaremos en esta página." },
    ],
    note: "Esta traducción se ofrece para su comodidad. Si difiere de la versión en coreano, prevalece la versión en coreano.",
    home: "← Inicio",
  },

  pt: {
    code: "pt",
    htmlLang: "pt-BR",
    label: "Português (Brasil)",
    title: "Política de Privacidade",
    effective: "Vigência: 14 de dezembro de 2026",
    intro: 'A KENOSISM (doravante "Empresa") valoriza os dados pessoais dos usuários de seus aplicativos móveis e serviços web (doravante "Serviços") e cumpre a legislação aplicável, incluindo a Lei de Proteção de Informações Pessoais da República da Coreia.',
    sections: [
      { h: "1. Dados que coletamos", ul: ["Ao entrar com uma conta social, como a do Google: nome, endereço de e-mail e foto do perfil", "Dados gerados automaticamente durante o uso dos Serviços: informações do dispositivo, registros de uso do app e registros de erros", "Ao entrar em contato: endereço de e-mail e conteúdo da mensagem"] },
      { h: "2. Para que usamos", ul: ["Identificar usuários e prestar os Serviços, como o login", "Melhorar os Serviços, analisar erros e responder a contatos", "Prevenir uso indevido e cumprir obrigações legais"] },
      { h: "3. Período de retenção", p: "Excluímos os dados pessoais sem demora quando o usuário encerra a conta ou quando a finalidade da coleta é atingida. Quando a lei exige a guarda, mantemos os dados pelo prazo exigido." },
      { h: "4. Compartilhamento e operadores", p: "Não vendemos nem fornecemos dados pessoais a terceiros sem o consentimento do usuário. Para operar os Serviços, podemos usar serviços de nuvem como os do Google (Firebase, Google Cloud); esses fornecedores tratam os dados somente conforme nossas instruções." },
      { h: "5. Dados de usuário do Google", p: <>As informações recebidas por meio das APIs do Google são usadas apenas para oferecer ao usuário funcionalidades dos Serviços. Não são usadas para publicidade nem transferidas a terceiros. O uso e a transferência das informações recebidas das APIs do Google seguem a {policyLink("Política de Dados do Usuário dos Serviços de API do Google")}, incluindo os requisitos de Uso Limitado.</> },
      {
        h: "6. Aviso específico do app: SoundCoach",
        soundcoach: true,
        p: "O SoundCoach (app para Android) não coleta nenhum dos dados listados na seção 1. Veja o que o app trata e como.",
        ul: [
          "Microfone: o app usa a entrada do microfone para medir volume, frequência e afinação. O som é analisado em tempo real somente no dispositivo; nunca é gravado, armazenado ou transmitido. A permissão do microfone é pedida na primeira vez que você usa Passagem de som, Monitoramento ou Afinador, e pode ser negada a qualquer momento nas configurações do dispositivo.",
          "Monitoramento durante o show: para continuar medindo com a tela desligada, o app usa o microfone em um serviço em primeiro plano e mostra uma notificação enquanto ele está ativo. Os alertas são enviados apenas por vibração e notificações.",
          "Internet: o app não tem permissão de acesso à internet, então nenhuma informação é enviada à Empresa ou a terceiros. Ele também não usa ferramentas de publicidade ou de análise.",
          "Configurações: o tipo de mesa de som, os nomes de microfones e instrumentos, as posições de volume e outros dados que você inserir ficam salvos apenas no dispositivo. Se o backup do Android estiver ativado, essas informações podem ser incluídas no backup da sua própria conta do Google. A Empresa não tem acesso a esse backup.",
          'Exclusão: você pode apagar tudo o que está salvo no dispositivo com "Apagar todos os ajustes" em Ajustes do app ou desinstalando o app. O app não usa contas, então não há um processo separado de exclusão de conta.',
          "Idiomas: o app está disponível em coreano, inglês, espanhol, português (Brasil), indonésio e japonês, e esta política é oferecida nos mesmos idiomas.",
        ],
      },
      { h: "7. Direitos do usuário", p: "O usuário pode, a qualquer momento, solicitar acesso, correção ou exclusão de seus dados pessoais, ou a suspensão do tratamento, pelo e-mail abaixo, e atenderemos sem demora. A exclusão da conta e dos dados pode ser solicitada da mesma forma." },
      { h: "8. Crianças", p: "Não coletamos intencionalmente dados pessoais de crianças menores de 14 anos." },
      { h: "9. Medidas de segurança", p: "Adotamos medidas técnicas e administrativas para proteger os dados pessoais, como criptografia em trânsito (HTTPS) e concessão mínima de acessos." },
      { h: "10. Encarregado de dados e contato", p: <>E-mail: {mail}</> },
      { h: "11. Alterações desta política", p: "Se esta política mudar, avisaremos nesta página." },
    ],
    note: "Esta tradução é oferecida para sua conveniência. Em caso de divergência, prevalece a versão em coreano.",
    home: "← Início",
  },

  id: {
    code: "id",
    htmlLang: "id",
    label: "Bahasa Indonesia",
    title: "Kebijakan Privasi",
    effective: "Berlaku sejak: 14 Desember 2026",
    intro: 'KENOSISM (selanjutnya "Perusahaan") menghargai data pribadi pengguna aplikasi seluler dan layanan web kami (selanjutnya "Layanan") serta mematuhi peraturan yang berlaku, termasuk Undang-Undang Perlindungan Informasi Pribadi Republik Korea.',
    sections: [
      { h: "1. Data yang kami kumpulkan", ul: ["Saat masuk dengan akun media sosial seperti Google: nama, alamat email, dan foto profil", "Data yang dibuat otomatis saat menggunakan Layanan: informasi perangkat, riwayat penggunaan aplikasi, dan log galat", "Saat menghubungi kami: alamat email dan isi pertanyaan"] },
      { h: "2. Tujuan penggunaan", ul: ["Mengidentifikasi pengguna dan menyediakan Layanan, seperti fitur masuk", "Meningkatkan Layanan, menganalisis galat, dan menjawab pertanyaan", "Mencegah penyalahgunaan dan memenuhi kewajiban hukum"] },
      { h: "3. Masa penyimpanan", p: "Kami menghapus data pribadi tanpa penundaan ketika pengguna menutup akun atau ketika tujuan pengumpulannya telah tercapai. Jika hukum mewajibkan penyimpanan, kami menyimpannya selama jangka waktu yang diwajibkan." },
      { h: "4. Pemberian kepada pihak ketiga dan penyedia layanan", p: "Kami tidak menjual atau memberikan data pribadi kepada pihak ketiga tanpa persetujuan pengguna. Untuk menjalankan Layanan, kami dapat menggunakan layanan cloud seperti Google (Firebase, Google Cloud); penyedia tersebut hanya memproses data sesuai instruksi kami." },
      { h: "5. Data pengguna Google", p: <>Informasi yang diterima melalui API Google hanya digunakan untuk menyediakan fitur Layanan bagi pengguna. Informasi tersebut tidak digunakan untuk iklan dan tidak dialihkan kepada pihak ketiga. Penggunaan dan pengalihan informasi yang diterima dari API Google mematuhi {policyLink("Kebijakan Data Pengguna Layanan API Google")}, termasuk persyaratan Penggunaan Terbatas.</> },
      {
        h: "6. Pemberitahuan khusus aplikasi: SoundCoach",
        soundcoach: true,
        p: "SoundCoach (aplikasi Android) tidak mengumpulkan data apa pun yang disebutkan di bagian 1. Berikut data yang ditangani aplikasi dan caranya.",
        ul: [
          "Mikrofon: aplikasi menggunakan input mikrofon untuk mengukur kerasnya suara, frekuensi, dan nada. Suara hanya dianalisis secara real-time di dalam perangkat; tidak pernah direkam, disimpan, atau dikirim. Izin mikrofon diminta saat Anda pertama kali menggunakan Soundcheck, Monitoring, atau Tuner, dan dapat ditolak kapan saja di pengaturan perangkat.",
          "Monitoring saat pertunjukan: agar tetap mengukur saat layar mati, aplikasi menggunakan mikrofon melalui layanan latar depan (foreground service) dan menampilkan notifikasi selama berjalan. Peringatan hanya disampaikan melalui getaran dan notifikasi.",
          "Internet: aplikasi tidak memiliki izin internet, sehingga tidak ada informasi yang dikirim ke Perusahaan atau pihak ketiga. Aplikasi juga tidak menggunakan alat iklan atau analitik.",
          "Pengaturan: jenis mixer, nama mikrofon dan instrumen, posisi volume, dan data lain yang Anda masukkan hanya disimpan di perangkat. Jika pencadangan Android aktif, data ini dapat ikut masuk ke cadangan akun Google milik Anda sendiri. Perusahaan tidak dapat mengakses cadangan tersebut.",
          'Penghapusan: Anda dapat menghapus semua data di perangkat dengan "Hapus semua pengaturan" di Pengaturan aplikasi atau dengan mencopot aplikasi. Aplikasi tidak menggunakan akun, jadi tidak ada proses penghapusan akun terpisah.',
          "Bahasa: aplikasi tersedia dalam bahasa Korea, Inggris, Spanyol, Portugis (Brasil), Indonesia, dan Jepang, dan kebijakan ini disediakan dalam bahasa yang sama.",
        ],
      },
      { h: "7. Hak pengguna", p: "Pengguna dapat kapan saja meminta akses, perbaikan, atau penghapusan data pribadinya, atau penghentian pemrosesannya, melalui email di bawah, dan kami akan menindaklanjutinya tanpa penundaan. Penghapusan akun dan data juga dapat diminta dengan cara yang sama." },
      { h: "8. Data pribadi anak", p: "Kami tidak dengan sengaja mengumpulkan data pribadi anak di bawah usia 14 tahun." },
      { h: "9. Langkah keamanan", p: "Kami menerapkan langkah teknis dan administratif untuk melindungi data pribadi, seperti enkripsi saat transmisi (HTTPS) dan pembatasan hak akses seminimal mungkin." },
      { h: "10. Penanggung jawab data pribadi dan kontak", p: <>Email: {mail}</> },
      { h: "11. Perubahan kebijakan", p: "Jika kebijakan ini berubah, kami akan mengumumkannya di halaman ini." },
    ],
    note: "Terjemahan ini disediakan untuk kemudahan Anda. Jika terdapat perbedaan, versi bahasa Korea yang berlaku.",
    home: "← Beranda",
  },

  ja: {
    code: "ja",
    htmlLang: "ja",
    label: "日本語",
    title: "プライバシーポリシー",
    effective: "施行日：2026年12月14日",
    intro: "KENOSISM（以下「当社」）は、当社が提供するモバイルアプリおよびウェブサービス（以下「本サービス」）の利用者の個人情報を大切に扱い、大韓民国「個人情報保護法」をはじめとする関係法令を遵守します。",
    sections: [
      { h: "1. 収集する個人情報", ul: ["Googleなどのソーシャルアカウントでログインする場合：氏名、メールアドレス、プロフィール写真", "本サービスの利用過程で自動的に生成される情報：端末情報、アプリの利用記録、エラーログ", "お問い合わせの場合：メールアドレスおよびお問い合わせ内容"] },
      { h: "2. 利用目的", ul: ["会員の識別およびログインなど本サービスの提供", "本サービスの改善、エラーの分析およびお問い合わせへの対応", "不正利用の防止および法令上の義務の履行"] },
      { h: "3. 保有および利用期間", p: "個人情報は、退会時または収集・利用目的の達成後、遅滞なく破棄します。ただし、関係法令により保管が必要な場合は、その期間保管します。" },
      { h: "4. 第三者提供および処理の委託", p: "当社は、利用者の同意なく個人情報を第三者に販売または提供しません。本サービスの運営のため、Google（Firebase、Google Cloud）などのクラウドサービスを利用することがあり、当該事業者は当社の指示に従ってのみ情報を処理します。" },
      { h: "5. Googleユーザーデータ", p: <>Google APIを通じて受け取った情報は、利用者に本サービスの機能を提供する目的にのみ使用し、広告目的に使用したり第三者に移転したりしません。当社によるGoogle APIの使用およびデータの移転は、{policyLink("Google API サービスのユーザーデータに関するポリシー")}（限定使用の要件を含む）を遵守します。</> },
      {
        h: "6. アプリ別のご案内：SoundCoach",
        soundcoach: true,
        p: "SoundCoach（Androidアプリ）は、第1項の情報を収集しません。アプリが扱う情報と処理方法は次のとおりです。",
        ul: [
          "マイク：音の大きさ・周波数・音程を測るためにマイク入力を使用します。音は端末内でリアルタイムに分析するだけで、録音・保存・送信は行いません。マイクの許可は、サウンドチェック・モニタリング・チューナーを初めて使うときにお願いし、端末の設定からいつでも拒否できます。",
          "本番中のモニタリング：画面が消えても測定を続けるため、フォアグラウンドサービスでマイクを使用し、その間は通知を表示します。警告は振動と通知でのみお知らせします。",
          "インターネット：アプリにはインターネットの権限がないため、いかなる情報も当社や第三者に送信されません。広告・分析ツールも使用しません。",
          "セッティング情報：利用者が入力したミキサーの形、マイク・楽器の名前、ボリュームの位置などは、端末内にのみ保存されます。端末のAndroidバックアップがオンの場合、これらの情報が利用者ご本人のGoogleアカウントのバックアップに含まれることがあります。当社はこのバックアップにアクセスできません。",
          "削除：アプリの設定にある「すべての設定を消去」またはアプリのアンインストールにより、端末に保存された情報をすべて消去できます。アカウントを作成しないため、別途のアカウント削除手続きはありません。",
          "言語：アプリは韓国語、英語、スペイン語、ポルトガル語（ブラジル）、インドネシア語、日本語に対応しており、本ポリシーも同じ言語で提供します。",
        ],
      },
      { h: "7. 利用者の権利", p: "利用者はいつでも、自身の個人情報の閲覧、訂正、削除、処理の停止を求めることができます。下記のメールアドレスまでご連絡いただければ、遅滞なく対応します。アカウントおよびデータの削除も同じ方法でご依頼いただけます。" },
      { h: "8. 児童の個人情報", p: "当社は、14歳未満の児童の個人情報を故意に収集しません。" },
      { h: "9. 安全管理措置", p: "当社は、通信の暗号化（HTTPS）、アクセス権限の最小化など、個人情報保護のための技術的・管理的措置を講じています。" },
      { h: "10. 個人情報保護責任者およびお問い合わせ", p: <>メール：{mail}</> },
      { h: "11. ポリシーの変更", p: "本ポリシーを変更する場合は、このページでお知らせします。" },
    ],
    note: "この翻訳は便宜のために提供するものです。韓国語版と内容が異なる場合は、韓国語版が優先します。",
    home: "← ホーム",
  },
};

/** Picks the policy language from ?lang=, then the browser's languages; English for any other language. */
export function pickLang(search: string, browser: readonly string[]): LangCode {
  const asked = new URLSearchParams(search).get("lang")?.toLowerCase().slice(0, 2);
  if (asked && (LANGS as readonly string[]).includes(asked)) return asked as LangCode;
  for (const tag of browser) {
    const base = tag.toLowerCase().split("-")[0];
    const code = base === "in" ? "id" : base; // older Android reports Indonesian as "in"
    if ((LANGS as readonly string[]).includes(code)) return code as LangCode;
  }
  return browser.length ? "en" : "ko";
}
