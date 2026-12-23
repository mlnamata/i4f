// Jmenovky na Summit: 90 × 55 mm, deset na A4. Žlutá smí na fotku, růžová ne, bílá je tým.
export const size = ["210mm", "297mm"];
const sheet = (tone, label, table) => (logo) =>
  `<section class="page" style="padding:11mm 15mm"><div style="display:grid;grid-template-columns:90mm 90mm;grid-auto-rows:55mm">${Array(
    10,
  )
    .fill(
      `<div class="${tone}" style="outline:0.2mm dashed var(--muted);padding:5mm;display:flex;flex-direction:column;justify-content:space-between"><div style="display:flex;justify-content:space-between;align-items:flex-start"><img src="${logo}" alt="" style="height:8.5mm"><span style="font-size:9pt">${label}</span></div><div style="border-bottom:0.5mm solid;height:14mm"></div><p style="font-size:9pt;display:flex;justify-content:space-between"><span>škola nebo firma</span><span>${table}</span></p></div>`,
    )
    .join("")}</div></section>`;
export default ({ logo }) =>
  [
    sheet("yellow", "I4F Summit", "stůl ____ kolo ____"),
    sheet("pink", "I4F Summit, nefotit", "stůl ____ kolo ____"),
    sheet("orange", "I4F Summit, tým", "role"),
  ]
    .map((s) => s(logo.jednobarevna))
    .join("");
