(function () {
  // ربط أزرار الإيداع والسحب والتنقل في الشريط العلوي عبر جميع الصفحات
  document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    // تحديث روابط الشريط العلوي لتشير للصفحات المخصصة بدلاً من الروابط الداخلية
    document.querySelectorAll('a').forEach(a => {
      const txt = (a.textContent || '').trim();
      if (txt === 'تداول' || txt === 'التداول الفوري' || txt.startsWith('تداول ⌄')) {
        if (!path.endsWith('trade.html')) a.setAttribute('href', './trade.html');
      } else if (txt === 'المحفظة' || txt === 'الأصول' || txt === 'نظرة عامة على المحفظة') {
        a.setAttribute('href', './wallet.html');
      } else if (txt === 'الإدارة' || txt === 'بوابة VIP والمؤسسات') {
        a.setAttribute('href', './admin.html');
      }
    });

    // توجيه زر "↓ إيداع" الأصفر في الشريط العلوي إلى صفحة الإيداع المخصصة
    const depBtn = document.getElementById('depositNavBtn');
    if (depBtn) {
      depBtn.onclick = () => { window.location.href = './funds.html?mode=deposit'; };
    }

    // التحقق من حالة الكيان الإقليمي (NEXORA_SA / AE / BH) وتنبيه المستخدم عند محاولة السحب إذا كان الكيان معلقاً
    const residence = localStorage.getItem('nexora_user_residence') || 'SA';
    const entityCode = `NEXORA_${residence}`;
    const overrides = JSON.parse(localStorage.getItem('nexora_entity_overrides') || '{}');
    const entityStatus = overrides[entityCode] || 'DISABLED';

    if (path.endsWith('funds.html') && entityStatus !== 'ACTIVE_SANDBOX') {
      const banner = document.getElementById('kycAlertBanner');
      if (banner) {
        banner.style.display = 'flex';
        banner.innerHTML = `
          <div>
            <div style="font-size:15px; font-weight:700; color:#FCD535; margin-bottom:4px;">
              تنبيه الامتثال الإقليمي (${entityCode}: ${entityStatus})
            </div>
            <div style="font-size:13px; color:#848E9C;">
              الكيان الإقليمي لدولة (${residence}) في وضع الإيقاف التنظيمي الافتراضي. يمكنك تفعيله من لوحة الإدارة لاختبار السحب والإيداع الكامل.
            </div>
          </div>
          <button class="btn-yellow" onclick="window.location.href='./admin.html'">فتح لوحة الإدارة للتفعيل</button>
        `;
      }
    }
  });
})();
// وحدة التحكم الفورية بوضع المحاكاة (Simulation Mode Toggle)
(function () {
  window.getNexoraSimulationMode = function () {
    const stored = localStorage.getItem('nexora_simulation_mode');
    return stored === null ? true : stored === 'true';
  };

  window.toggleNexoraSimulationMode = function () {
    const next = !window.getNexoraSimulationMode();
    localStorage.setItem('nexora_simulation_mode', String(next));
    alert(next
      ? 'تم تفعيل وضع المحاكاة (Simulation Mode: ON) — يستخدم بيانات التجربة والسيولة الداخلية.'
      : 'تم إيقاف وضع المحاكاة (Production Liquidity Mode) — النظام جاهز لاستقبال سيولة خارجية حقيقية.'
    );
    location.reload();
  };

  document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.endsWith('admin.html')) {
      const container = document.querySelector('main') || document.body;
      const bar = document.createElement('div');
      const isSim = window.getNexoraSimulationMode();
      bar.style.cssText = 'background:#181A20;border:1px solid #2B3139;border-radius:10px;padding:14px 18px;margin:16px auto;max-width:1200px;display:flex;justify-content:space-between;align-items:center;color:#EAECEF;font-family:sans-serif;';
      bar.innerHTML = `
        <div>
          <strong style="color:${isSim ? '#FCD535' : '#0ECB81'};">
            وضع التشغيل الحالي: ${isSim ? 'SIMULATION MODE (بيانات تجريبية)' : 'LIVE LIQUIDITY READY (إنتاج حقيقي)'}
          </strong>
          <div style="font-size:12px;color:#848E9C;margin-top:4px;">
            يمكنك التبديل الفوري هنا أو عبر متغير البيئة SIMULATION_MODE في ملف .env
          </div>
        </div>
        <button onclick="window.toggleNexoraSimulationMode()" style="background:${isSim ? '#0ECB81' : '#FCD535'};color:#0B0E11;border:none;padding:10px 16px;border-radius:8px;font-weight:700;cursor:pointer;">
          ${isSim ? 'إيقاف المحاكاة والتحويل للإنتاج' : 'إعادة تفعيل وضع المحاكاة'}
        </button>
      `;
      container.prepend(bar);
    }
  });
})();
