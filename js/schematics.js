/* ==========================================================================
   Interactive Architecture Simulators (Mounted inside Case-Study Drawer)
   ========================================================================== */

export function mountSimulator(container, type, getLang) {
  if (!container || !type) return;
  if (type === 'rwdm') renderRwdm(container, getLang);
  if (type === 'prowash') renderProwash(container, getLang);
  if (type === 'academy') renderAcademy(container, getLang);
}

function renderRwdm(el, getLang) {
  let mode = 'tenant';
  const draw = () => {
    const ar = getLang() === 'ar';
    const red = mode === 'redacted';
    el.innerHTML = `
      <div class="sim-box">
        <div class="sim-tabs">
          <button type="button" class="seg-btn ${!red ? 'is-active' : ''}" data-m="tenant">${ar ? 'طبقة العزل' : 'Tenant Layer'}</button>
          <button type="button" class="seg-btn ${red ? 'is-active' : ''}" data-m="redacted">${ar ? 'النواة المحجوبة' : 'Protected Core'}</button>
        </div>
        <div class="sim-grid">
          <div class="sim-node ${!red ? 'is-ok' : ''}"><div class="sim-k">TENANT A</div><div class="sim-v mono">tenant_alpha</div></div>
          <div class="sim-node ${!red ? 'is-ok' : ''}"><div class="sim-k">TENANT B</div><div class="sim-v mono">tenant_beta</div></div>
          <div class="sim-node"><div class="sim-k">VAULT</div><div class="sim-v">Fernet AES</div></div>
        </div>
        <div class="sim-verdict is-nda">
          ${
            red
              ? (ar ? 'n8n AI Agents لأتمتة سير عمل الاختبارات (Locust & k6) — المخطط الداخلي والعقد محجوبة لحماية الفكرة (NDA فقط).' : 'n8n AI Agents orchestrating automated QA workflows (Locust & k6) — internal node graph & formulas masked (NDA only).')
              : (ar ? 'كل مؤسسة معزولة بمخطط PostgreSQL مستقل عبر django-tenants.' : 'Every organization runs inside an isolated PostgreSQL schema via django-tenants.')
          }
        </div>
      </div>
    `;
    el.querySelectorAll('[data-m]').forEach((b) =>
      b.addEventListener('click', () => {
        mode = b.dataset.m;
        draw();
      })
    );
  };
  draw();
}

function renderProwash(el, getLang) {
  let sc = 'clean';
  const draw = () => {
    const ar = getLang() === 'ar';
    const leak = sc === 'leak';
    el.innerHTML = `
      <div class="sim-box">
        <div class="sim-tabs">
          <button type="button" class="seg-btn ${!leak ? 'is-active' : ''}" data-s="clean">${ar ? 'وردية متطابقة' : 'Balanced Shift'}</button>
          <button type="button" class="seg-btn ${leak ? 'is-active' : ''}" data-s="leak">${ar ? 'حقن تسرب (+2)' : 'Inject Leak (+2)'}</button>
        </div>
        <div class="sim-grid">
          <div class="sim-node ${!leak ? 'is-ok' : ''}"><div class="sim-k">POS</div><div class="sim-v mono">48</div></div>
          <div class="sim-node ${!leak ? 'is-ok' : ''}"><div class="sim-k">${ar ? 'وصولات العمال' : 'CREW SLIPS'}</div><div class="sim-v mono">48</div></div>
          <div class="sim-node ${leak ? 'is-danger' : 'is-ok'}"><div class="sim-k">${ar ? 'رصد الكاميرا' : 'AI CAM'}</div><div class="sim-v mono">${leak ? 50 : 48}</div></div>
        </div>
        <div class="sim-verdict ${leak ? 'is-danger' : 'is-ok'}">
          ${
            leak
              ? (ar ? 'تنبيه تدقيق: DELTA +2 — سيارتان بدون فاتورة POS!' : 'AUDIT FLAG: DELTA +2 — 2 scanned vehicles lack POS invoices!')
              : (ar ? 'مطابقة كاملة: DELTA 0 — الصندوق والمخزون والرواتب جاهزة.' : 'RECONCILED: DELTA 0 — cashbox, inventory & payroll cleared.')
          }
        </div>
      </div>
    `;
    el.querySelectorAll('[data-s]').forEach((b) =>
      b.addEventListener('click', () => {
        sc = b.dataset.s;
        draw();
      })
    );
  };
  draw();
}

function renderAcademy(el, getLang) {
  const states = {
    ACTIVE: { ok: true, en: 'ACCESS GRANTED — Valid subscription logged.', ar: 'سماح بالدخول — اشتراك فعّال.' },
    EXPIRING: { ok: true, en: 'ALLOW + WARN — Prompt reception for renewal.', ar: 'سماح مع تنبيه — اقتراح التجديد.' },
    EXPIRED: { ok: false, en: 'ACCESS DENIED — Route visitor to reception.', ar: 'رفض الدخول — توجيه للاستقبال.' },
    SUSPENDED: { ok: false, en: 'HARD BLOCK — Admin override required.', ar: 'حظر إداري — يتطلب صلاحية مدير.' },
    ARCHIVED: { ok: false, en: 'READ-ONLY — Card token permanently inactive.', ar: 'مؤرشف — البطاقة معطلة نهائياً.' }
  };
  let cur = 'ACTIVE';
  const draw = () => {
    const ar = getLang() === 'ar';
    const st = states[cur];
    el.innerHTML = `
      <div class="sim-box">
        <div class="sim-tabs" style="flex-wrap:wrap;">
          ${Object.keys(states)
            .map((k) => `<button type="button" class="seg-btn ${cur === k ? 'is-active' : ''}" data-st="${k}">${k}</button>`)
            .join('')}
        </div>
        <div class="sim-verdict ${st.ok ? 'is-ok' : 'is-danger'}">${ar ? st.ar : st.en}</div>
      </div>
    `;
    el.querySelectorAll('[data-st]').forEach((b) =>
      b.addEventListener('click', () => {
        cur = b.dataset.st;
        draw();
      })
    );
  };
  draw();
}
