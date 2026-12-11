/* Shared document preview for staff and vendor resume views. */
(() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const down = icon('<path d="M12 3v13m-6-6 6 6 6-6M4 20h16"/>');
  let current;
  window.CCResumeDocument = o => {
    current = o;
    const d=o.profile, f=o.file, section=(h,b)=>b?`<h5>${h}</h5>${b}`:'';
    const preview = `<h4>${esc(d.name)}</h4><div class="resume-subtitle">${esc(d.role)}${d.location?' · '+esc(d.location):''}</div>`+
      section('Summary', d.summary?`<p>${esc(d.summary)}</p>`:'')+
      section('Experience',(d.jobs||[]).map(j=>`<div class="resume-job"><b>${esc(j.role)}</b> · ${esc(j.employer)}<small>${esc(j.period)}</small><ul>${(j.bullets||[]).map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div>`).join(''))+
      ['Skills','Certifications','Education','Spoken languages'].map((h,i)=>section(h,(d[['skills','certs','education','languages'][i]]||[]).length?`<p>${d[['skills','certs','education','languages'][i]].map(esc).join(' · ')}</p>`:'')).join('');
    current.preview=preview;
    return `<div class="mov resume-overlay" data-a="closeBg"><div class="resume-dialog" role="dialog" aria-modal="true" aria-label="Resume"><button class="resume-close" data-a="${o.closeAction}" aria-label="Close resume">×</button>${f?'<p class="resume-count">1 file</p>':''}${f?`<div class="resume-file"><span class="resume-file-icon">${icon('<path d="M6 2h8l4 4v16H6zM14 2v5h5M9 12h6M9 16h4"/>')}</span><div><b>${esc(f.file)}</b><small>Uploaded${f.date?' · '+esc(f.date):''}</small></div>${f.data?`<button class="resume-download" data-resume-download aria-label="Download ${esc(f.file)}">${down}</button>`:''}</div>`:''}<div class="resume-preview">${preview}</div><div class="resume-actions"><button class="btn" data-a="${o.closeAction}">Close</button>${o.onUpload?`<button class="btn" data-resume-upload>${icon('<path d="M12 17V4m-6 6 6-6 6 6M4 20h16"/>')}Upload new resume</button><input type="file" data-resume-input accept=".pdf,.doc,.docx" hidden>`:''}<button class="btn primary" data-resume-download>${down}${f&&f.data?'Download':'Download preview'}</button></div></div></div>`;
  };
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-resume-upload]')) document.querySelector('[data-resume-input]')?.click();
    if(!e.target.closest('[data-resume-download]')||!current) return;
    const f=current.file, a=document.createElement('a');
    a.href=f&&f.data?f.data:URL.createObjectURL(new Blob([`<!doctype html><html><head><meta charset="utf-8"><title>Resume</title></head><body style="max-width:800px;margin:40px auto;font:16px/1.6 sans-serif">${current.preview}</body></html>`],{type:'text/html'}));
    a.download=f&&f.data?f.file:current.profile.name.replace(/\s+/g,'_')+'_Resume_Preview.html'; a.click(); if(!(f&&f.data))setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  });
  document.addEventListener('change',e=>{
    if(!e.target.matches('[data-resume-input]')||!e.target.files[0]||!current?.onUpload)return;
    const file=e.target.files[0], done=current.onUpload;
    if(!/\.(pdf|docx?)$/i.test(file.name)){e.target.value='';return;}
    const r=new FileReader();r.onload=()=>done({file:file.name,data:r.result,date:new Date().toISOString().slice(0,10),st:'draft'});r.readAsDataURL(file);
  });
})();
