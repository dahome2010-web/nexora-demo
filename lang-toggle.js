(function () {
  const KEY = "nexora_lang";
  const saved = localStorage.getItem(KEY);
  const lang = (saved === "ar" || saved === "en") ? saved : "en";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const labels = {
    en: { navDash: "Dashboard", navTrade: "Trade", navWallet: "Wallet", navFunds: "Funds", navAdmin: "Admin", toggle: "AR" },
    ar: { navDash: "لوحة التحكم", navTrade: "التداول", navWallet: "المحفظة", navFunds: "الأرصدة", navAdmin: "الإدارة", toggle: "EN" }
  };

  function applyLang(nextLang) {
    localStorage.setItem(KEY, nextLang);
    document.documentElement.lang = nextLang;
    document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n-en][data-i18n-ar]").forEach((el) => {
      el.textContent = nextLang === "ar" ? el.dataset.i18nAr : el.dataset.i18nEn;
    });
    const btn = document.getElementById("nexora-lang-toggle");
    if (btn) btn.textContent = labels[nextLang].toggle;
  }

  window.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("nexora-lang-toggle")) {
      const btn = document.createElement("button");
      btn.id = "nexora-lang-toggle";
      btn.type = "button";
      btn.style.cssText = "position:fixed;bottom:14px;right:14px;z-index:9999;padding:6px 10px;border-radius:6px;border:1px solid #444;background:#141821;color:#fff;font-size:12px;cursor:pointer;";
      btn.addEventListener("click", () => applyLang(localStorage.getItem(KEY) === "ar" ? "en" : "ar"));
      document.body.appendChild(btn);
    }
    applyLang(lang);
  });
})();