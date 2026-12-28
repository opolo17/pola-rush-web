export const summaries = {
  ko: "누르면 S, 떼면 N! 자석의 힘으로 장애물을 피하고, 25개의 스테이지에 도전하세요.",
  en: "Hold for S. Release for N. Dodge obstacles and master 25 magnetic challenges!"
};
export function rushMeta(locale:"en"|"ko") {
 const title = locale === "ko" ? "POLA RUSH | 누르면 S, 떼면 N" : "POLA RUSH | Hold for S. Release for N.";
 const path = locale === "ko" ? "/ko" : "/";
 return {title,description:summaries[locale],
   alternates:{canonical:path,languages:{ko:"/ko",en:"/","x-default":"/"}},
   openGraph:{title,description:summaries[locale],url:path,locale:locale==="ko"?"ko_KR":"en_US",images:["/social.webp"]}};
}
