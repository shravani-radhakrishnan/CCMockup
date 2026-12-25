/* Shared document preview for staff and vendor resume views. */
(() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const down = icon('<path d="M12 3v13m-6-6 6 6 6-6M4 20h16"/>');
  let current;
  /* One resume per consultant, shared by every portal on this browser, keyed by the consultant's email.
     The consultant portal saves here; admin and vendor look it up by the candidate's email.
     Client profiles are anonymous, so one demo profile (CC-104) is linked to the consultant who last uploaded. */
  const SK='cc_shared_resumes', rd=()=>{try{return JSON.parse(localStorage.getItem(SK)||'{}')||{}}catch(e){return {}}};
  window.CCResumeStore={
    save(email,file){ const k=String(email||'').trim().toLowerCase(); if(!k||!file) return; const S=rd(); S[k]=Object.assign({},file,{at:Date.now()}); S._consultant=k; try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){ console.warn('Resume too large to share in this demo') } },
    get(email){ const k=String(email||'').trim().toLowerCase(); return k?rd()[k]||null:null },
    forClientAlias(alias){ const S=rd(); return alias==='CC-104'&&S._consultant?S[S._consultant]||null:null },
    /* the most recently uploaded of two files */
    latest(a,b){ if(!a||!a.data) return b&&b.data?b:a||b||null; if(!b||!b.data) return a; return (b.at||0)>(a.at||0)?b:a; }
  };
  /* data: URLs are blocked in frames by some browsers; show the same bytes from a blob: URL */
  const blobs={};
  const blobUrl=d=>{ if(blobs[d]) return blobs[d]; const [h,b]=d.split(','), bin=atob(b), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i); return blobs[d]=URL.createObjectURL(new Blob([u],{type:(h.match(/^data:([^;]+)/)||[])[1]||'application/pdf'})); };
  const loaded={}, load=src=>loaded[src]||(loaded[src]=new Promise((ok,no)=>{ const t=document.createElement('script'); t.src=src; t.onload=ok; t.onerror=()=>{delete loaded[src];no()}; document.head.appendChild(t); }));
  /* Word (.docx) is turned into a PDF, then shown in the same PDF viewer as an uploaded PDF */
  const pdfs={};
  const mountDocx=async f=>{
    const el=document.querySelector('[data-resume-docx]'); if(!el) return;
    const show=url=>{ const box=document.querySelector('[data-resume-docx]'); if(box) box.outerHTML=`<iframe class="resume-frame" src="${url}#toolbar=0&navpanes=0" title="${esc(f.file)}"></iframe>`; };
    if(pdfs[f.data]) return show(pdfs[f.data]);
    try{
      await load('https://unpkg.com/jszip@3.10.1/dist/jszip.min.js'); await load('https://unpkg.com/docx-preview@0.3.2/dist/docx-preview.min.js');
      await load('https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js'); await load('https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js');
      const bin=atob(f.data.split(',')[1]), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
      const stage=document.createElement('div'); stage.style.cssText='position:fixed;left:-10000px;top:0;background:#fff'; document.body.appendChild(stage);
      await window.docx.renderAsync(u.buffer, stage, null, { inWrapper:false, ignoreWidth:false, ignoreHeight:false, breakPages:true });
      const pages=[...stage.querySelectorAll('section.docx')]; let pdf=null;
      for(const pg of pages){
        const c=await window.html2canvas(pg,{scale:2,backgroundColor:'#fff'}), w=pg.offsetWidth*.75, h=pg.offsetHeight*.75; /* css px -> pt */
        if(!pdf) pdf=new window.jspdf.jsPDF({unit:'pt',format:[w,h],orientation:w>h?'l':'p'}); else pdf.addPage([w,h],w>h?'l':'p');
        pdf.addImage(c.toDataURL('image/jpeg',.95),'JPEG',0,0,w,h);
      }
      stage.remove(); if(!pdf) throw new Error('empty');
      const blob=pdf.output('blob');
      show(pdfs[f.data]=URL.createObjectURL(blob));
    }catch(e){ const box=document.querySelector('[data-resume-docx]'); if(box) box.innerHTML=`<p class="resume-note">${esc(f.file)} couldn’t be shown here. Download it to open it.</p>`; }
  };

  window.CCResumeDocument = o => {
    current = o;
    const d=o.profile, f=o.file, section=(h,b)=>b?`<h5>${h}</h5>${b}`:'';
    const preview = `<h4>${esc(d.name)}</h4><div class="resume-subtitle">${esc(d.role)}${d.location?' · '+esc(d.location):''}</div>`+
      section('Summary', d.summary?`<p>${esc(d.summary)}</p>`:'')+
      section('Experience',(d.jobs||[]).map(j=>`<div class="resume-job"><b>${esc(j.role)}</b> · ${esc(j.employer)}<small>${esc(j.period)}</small><ul>${(j.bullets||[]).map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div>`).join(''))+
      ['Skills','Certifications','Education','Spoken languages'].map((h,i)=>section(h,(d[['skills','certs','education','languages'][i]]||[]).length?`<p>${d[['skills','certs','education','languages'][i]].map(esc).join(' · ')}</p>`:'')).join('');
    current.preview=preview;
    /* An uploaded file is shown exactly as uploaded, never re-laid out in the Cloud Club template. The template is only for profiles with no file. */
    const kind=f&&f.data?(/\.pdf$/i.test(f.file)||/^data:application\/pdf/.test(f.data)?'pdf':/\.docx$/i.test(f.file)?'docx':'other'):'';
    const body=kind==='pdf'?`<iframe class="resume-frame" src="${blobUrl(f.data)}#toolbar=0&navpanes=0" title="${esc(f.file)}"></iframe>`:
      kind==='docx'?`<div class="resume-frame resume-docx" data-resume-docx><p class="resume-note">Opening ${esc(f.file)}…</p></div>`:
      kind==='other'?`<div class="resume-frame resume-docx"><p class="resume-note">${esc(f.file)} is an older Word format that can’t be shown in the browser. Download it to open it.</p></div>`:
      `<div class="resume-preview">${preview}</div>`;
    if(kind==='docx') setTimeout(()=>mountDocx(f),0);
    return `<div class="mov resume-overlay" data-a="closeBg"><div class="resume-dialog" role="dialog" aria-modal="true" aria-label="Resume"><button class="resume-close" data-a="${o.closeAction}" aria-label="Close resume">×</button>${f?'<p class="resume-count">1 file</p>':''}${f?`<div class="resume-file"><span class="resume-file-icon">${icon('<path d="M6 2h8l4 4v16H6zM14 2v5h5M9 12h6M9 16h4"/>')}</span><div><b>${esc(f.file)}</b><small>Uploaded${f.date?' · '+esc(f.date):''}</small></div>${f.data?`<button class="resume-download" data-resume-download aria-label="Download ${esc(f.file)}">${down}</button>`:''}</div>`:''}${body}<div class="resume-actions"><button class="btn" data-a="${o.closeAction}">Close</button>${o.onUpload?`<button class="btn" data-resume-upload>${icon('<path d="M12 17V4m-6 6 6-6 6 6M4 20h16"/>')}Upload new resume</button><input type="file" data-resume-input accept=".pdf,.doc,.docx" hidden>`:''}<button class="btn primary" data-resume-download>${down}${f&&f.data?'Download':'Download preview'}</button></div></div></div>`;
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
    const r=new FileReader();r.onload=()=>done({file:file.name,data:r.result,date:new Date().toISOString().slice(0,10),st:'draft',at:Date.now()});r.readAsDataURL(file);
  });
})();
