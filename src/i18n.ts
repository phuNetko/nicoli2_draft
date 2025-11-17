import i18n from "i18next";
import Backend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";

import jaKanji from "./assets/locales/ja_kanji.json";
import jaHiragana from "./assets/locales/ja_hiragana.json";
import { LANGUAGES } from "./utils/constants";
const resources = {
  kanji: { translation: jaKanji },
  hiragana: { translation: jaHiragana },
};

console.log(localStorage.getItem("language"));

i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: localStorage.getItem("language") || LANGUAGES.KANJI,
    debug: false,
    interpolation: {
      escapeValue: false,
    },
  });
export default i18n;
