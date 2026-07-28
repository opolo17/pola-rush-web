export type Locale = "en" | "ko";

export const locales: Locale[] = ["en", "ko"];

export function homePath(locale: Locale) {
  return locale === "ko" ? "/ko" : "/";
}

export function privacyPath(locale: Locale) {
  return locale === "ko" ? "/ko/privacy" : "/privacy";
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "ko" : "en";
}

export type PrivacySection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  after?: string;
  links?: { label: string; href: string }[];
};

export type Dictionary = {
  metaTitle: string;
  metaDescription: string;
  privacyMetaTitle: string;
  privacyMetaDescription: string;
  navFeatures: string;
  navPrivacy: string;
  navContact: string;
  langLabel: string;
  byline: string;
  heroBody: string;
  cta: string;
  comingSoon: string;
  howTitle: string;
  howBody: string;
  nBody: string;
  sBody: string;
  featuresTitle: string;
  features: { title: string; body: string }[];
  playTitle: string;
  playBody: string;
  readPrivacy: string;
  footerCopy: string;
  privacyTitle: string;
  privacyEffective: string;
  privacyOperator: string;
  privacyIntro: string;
  privacySections: PrivacySection[];
};

const en: Dictionary = {
  metaTitle: "POLA RUSH — Attract or Repel",
  metaDescription:
    "Attract or Repel! Master N & S polarities in a high-speed neon arcade game by Opolo.",
  privacyMetaTitle: "Privacy Policy — POLA RUSH",
  privacyMetaDescription:
    "Privacy Policy for the POLA RUSH mobile game by Kyounghoon Han / Opolo.",
  navFeatures: "Features",
  navPrivacy: "Privacy",
  navContact: "Contact",
  langLabel: "한국어",
  byline: "BY OPOLO",
  heroBody:
    "Attract or Repel? Master N & S polarities in a high-speed neon arcade.",
  cta: "INITIATE RUSH",
  comingSoon: "Coming soon on Google Play",
  howTitle: "Attract or Repel",
  howBody:
    "Instantly switch between North and South. Dodge incoming obstacles, collect gems, and push your limits. Your reflexes decide the high score.",
  nBody: "Flip polarity in a blink. Same pole crashes — opposite passes.",
  sBody: "Stay sharp as speed ramps up on the neon grid.",
  featuresTitle: "Game Features",
  features: [
    {
      title: "Magnetic Control",
      body: "Switch N & S on the fly to harness attraction and repulsion.",
    },
    {
      title: "Neon Visuals",
      body: "Rush through a cyberpunk grid with cinematic glow.",
    },
    {
      title: "Garage Skins",
      body: "Unlock neon ball skins and customize your look.",
    },
    {
      title: "Easy. Addictive.",
      body: "Simple controls — easy to pick up, hard to master.",
    },
  ],
  playTitle: "Get ready to hit the grid",
  playBody:
    "Google Play listing coming soon. Privacy policy is live now for store review.",
  readPrivacy: "Read Privacy Policy",
  footerCopy: "Kyounghoon Han (Opolo) · POLA RUSH",
  privacyTitle: "Privacy Policy",
  privacyEffective: "Effective date: July 29, 2026",
  privacyOperator: "Operator: Kyounghoon Han (한경훈) / Opolo",
  privacyIntro:
    "This Privacy Policy explains how the mobile game POLA RUSH (“the App”), developed by Kyounghoon Han (한경훈) / Opolo, handles information.",
  privacySections: [
    {
      title: "1. Information We Process",
      paragraphs: [
        "The App does not require an account and does not ask for your name, phone number, or email by default.",
        "The following information may be processed automatically to operate the App and show ads:",
      ],
      bullets: [
        "Device & app info — device model, OS version, app version (stability / diagnostics)",
        "Advertising ID — such as AAID (personalized / measured ads via AdMob)",
        "Usage events — ad views / reward-related events and approximate analytics",
        "Local save data — gems, skins, settings, high score (stored on device)",
      ],
      after:
        "Game progress (gems, owned skins, settings, etc.) is stored locally on your device.",
    },
    {
      title: "2. Advertising (Google AdMob)",
      paragraphs: [
        "The App uses Google AdMob rewarded ads. Google may process advertising identifiers and device-related information to provide ads.",
        "You can limit ad personalization or reset your advertising ID in your device settings (menus vary by Android version).",
      ],
      links: [
        {
          label: "Google Privacy Policy",
          href: "https://policies.google.com/privacy",
        },
        { label: "AdMob Help", href: "https://support.google.com/admob/" },
      ],
    },
    {
      title: "3. Sharing",
      paragraphs: [
        "Opolo (Kyounghoon Han) does not sell your personal information. Advertising and measurement processing is handled under the policies of providers such as Google.",
      ],
    },
    {
      title: "4. Children",
      paragraphs: [
        "The App is not directed to children under 13. We do not knowingly collect personal information from children under 13.",
      ],
    },
    {
      title: "5. Retention",
      paragraphs: [
        "Local device data is typically removed when you uninstall the App. Ad and measurement data is retained according to Google and other third-party policies.",
      ],
    },
    {
      title: "6. Your Choices",
      paragraphs: [
        "You can control some processing through device settings, resetting your advertising ID, or uninstalling the App. For questions, contact opolo021@gmail.com.",
      ],
    },
    {
      title: "7. Changes",
      paragraphs: [
        "If this policy changes, we will update this page and the effective date.",
      ],
    },
    {
      title: "8. Contact",
      paragraphs: [
        "Kyounghoon Han (한경훈) / Opolo · POLA RUSH",
        "Email: opolo021@gmail.com",
      ],
    },
  ],
};

const ko: Dictionary = {
  metaTitle: "POLA RUSH — 끌어당길 것인가, 밀어낼 것인가",
  metaDescription:
    "N/S 극성을 전환하며 한계를 넘어서라! 짜릿한 속도감의 네온 자석 아케이드. 오폴로(한경훈).",
  privacyMetaTitle: "개인정보처리방침 — POLA RUSH",
  privacyMetaDescription:
    "POLA RUSH 모바일 게임 개인정보처리방침 (한경훈 / 오폴로).",
  navFeatures: "특징",
  navPrivacy: "개인정보",
  navContact: "문의",
  langLabel: "English",
  byline: "BY OPOLO",
  heroBody:
    "끌어당길 것인가, 밀어낼 것인가? N/S 극성으로 질주하는 네온 자석 아케이드.",
  cta: "INITIATE RUSH",
  comingSoon: "Google Play 출시 예정",
  howTitle: "끌어당길 것인가, 밀어낼 것인가",
  howBody:
    "자석의 극성을 순식간에 전환하여 다가오는 장애물을 회피하고, 필드의 젬을 수집하여 최고 기록에 도전하세요. 찰나의 판단력과 순발력이 승패를 좌우합니다.",
  nBody: "극성을 순간 전환하세요. 같은 극은 충돌, 반대 극은 통과합니다.",
  sBody: "네온 그리드 위에서 점점 빨라지는 속도에 집중하세요.",
  featuresTitle: "게임 특징",
  features: [
    {
      title: "자기력 컨트롤",
      body: "N극과 S극을 순간 스위칭해 인력과 척력을 활용하세요.",
    },
    {
      title: "네온 비주얼",
      body: "시네마틱 네온 글로우와 사이버펑크 그리드 배경.",
    },
    {
      title: "차고 & 스킨",
      body: "독창적인 네온 스킨을 해금하고 나만의 스타일을 완성하세요.",
    },
    {
      title: "쉽고 중독성 있게",
      body: "직관적인 조작으로 누구나 바로 즐기는 하이퍼 캐주얼 아케이드.",
    },
  ],
  playTitle: "자력선 속으로 출격",
  playBody:
    "Google Play 등록을 준비 중입니다. 스토어 심사용 개인정보처리방침은 이미 공개되어 있습니다.",
  readPrivacy: "개인정보처리방침 보기",
  footerCopy: "한경훈 (Opolo) · POLA RUSH",
  privacyTitle: "개인정보처리방침",
  privacyEffective: "시행일: 2026년 7월 29일",
  privacyOperator: "운영자: 한경훈 (Kyounghoon Han) / Opolo",
  privacyIntro:
    "본 개인정보처리방침은 모바일 게임 POLA RUSH(이하 “본 앱”)의 개인정보 처리에 대해 설명합니다. 운영자: 한경훈 / Opolo.",
  privacySections: [
    {
      title: "1. 수집하는 정보",
      paragraphs: [
        "본 앱은 회원 가입을 요구하지 않으며, 이름·전화번호·이메일 등 직접 식별 정보를 기본적으로 수집하지 않습니다.",
        "다만 서비스 제공 및 광고를 위해 다음과 같은 정보가 자동으로 처리될 수 있습니다.",
      ],
      bullets: [
        "기기·앱 정보 — 기기 모델, OS 버전, 앱 버전 (안정적 동작, 오류 분석)",
        "광고 식별자 — AAID 등 (AdMob 맞춤/측정 광고)",
        "이용 기록 — 광고 시청·보상 관련 이벤트, 대략적 이용 통계",
        "로컬 저장 데이터 — 젬, 스킨, 설정, 최고 점수 (기기 내 저장)",
      ],
      after:
        "게임 진행 데이터(젬, 보유 스킨, 설정 등)는 기본적으로 기기에 로컬 저장됩니다.",
    },
    {
      title: "2. 광고 (Google AdMob)",
      paragraphs: [
        "본 앱은 Google AdMob 보상형 광고를 사용합니다. 광고 제공 과정에서 Google이 광고 식별자 및 기기 관련 정보를 처리할 수 있습니다.",
        "사용자는 기기 설정에서 광고 맞춤설정을 제한하거나 광고 ID를 재설정할 수 있습니다. (메뉴는 Android 버전에 따라 다를 수 있습니다.)",
      ],
      links: [
        {
          label: "Google 개인정보처리방침",
          href: "https://policies.google.com/privacy",
        },
        { label: "AdMob 안내", href: "https://support.google.com/admob/" },
      ],
    },
    {
      title: "3. 제3자 제공·처리위탁",
      paragraphs: [
        "운영자(한경훈 / Opolo)는 이용자 개인정보를 판매하지 않습니다. 광고·분석 목적의 처리는 Google 등 서비스 제공업체의 정책에 따릅니다.",
      ],
    },
    {
      title: "4. 아동",
      paragraphs: [
        "본 앱은 만 13세 미만 아동을 대상으로 하지 않습니다. 만 13세 미만의 개인정보를 고의로 수집하지 않습니다.",
      ],
    },
    {
      title: "5. 보관 및 파기",
      paragraphs: [
        "기기 로컬 데이터는 앱 삭제 시 함께 삭제되는 것이 일반적입니다. 광고·측정 관련 데이터는 Google 등 제3자 정책에 따라 보관·파기됩니다.",
      ],
    },
    {
      title: "6. 이용자 권리",
      paragraphs: [
        "기기 설정, 앱 삭제, 광고 ID 재설정 등으로 일부 처리를 제한할 수 있습니다. 문의는 opolo021@gmail.com 으로 연락해 주세요.",
      ],
    },
    {
      title: "7. 정책 변경",
      paragraphs: [
        "본 방침이 변경되면 시행일과 함께 이 페이지를 갱신합니다.",
      ],
    },
    {
      title: "8. 연락처",
      paragraphs: [
        "한경훈 (Kyounghoon Han) / Opolo · POLA RUSH",
        "이메일: opolo021@gmail.com",
      ],
    },
  ],
};

export const dictionary = { en, ko };

export function getDictionary(locale: Locale): Dictionary {
  return dictionary[locale];
}
