const $ = id => document.getElementById(id);
const el = (tag, text, cls) => {const n=document.createElement(tag); if(text) n.textContent=text; if(cls)n.className=cls; return n;};
const btn = (label, action) => {const b=el('button',label,'btn'); b.type='button'; b.addEventListener('click',action); return b;};
function link(label,url,cls='btn'){const a=el('a',label,cls);a.href=url;return a;}
function showDetail(title,body,image){$('detail-content').replaceChildren(el('h2',title)); if(image){const im=el('img');im.src=image;im.alt=title;$('detail-content').append(im);} if(body)$('detail-content').append(el('p',body));$('detail').showModal();}
$('close').onclick=()=>$('detail').close();
$('menu').onclick=()=>{const open=$('links').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open));};
$('links').addEventListener('click',e=>{if(e.target.tagName==='A'){$('links').classList.remove('open');$('menu').setAttribute('aria-expanded','false');}});
try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark';}catch(e){}
$('theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t);}catch(e){}};
$('year').textContent=new Date().getFullYear();
if(profile.photo){const im=el('img');im.src=profile.photo;im.alt='Ozioma Nwaka';$('portrait').replaceChildren(im);}
if(profile.cv){$('cv').href=profile.cv;$('cv').download='';}else{$('cv').href='#contact';$('cv').textContent='Request CV';}
for(const [name,url] of [['GitHub',profile.github],['LinkedIn',profile.linkedin]]){if(url){$('socials').append(link(name+' ↗',url));$('contact-links').append(link(name+' ↗',url));}}
if(profile.email)$('contact-links').append(link('Email',`mailto:${profile.email}`));
for(const [icon,name] of skills){const c=el('div',null,'skill');c.append(el('i',icon),el('span',name));$('skill-grid').append(c);}
projects.forEach((p,i)=>{const c=el('article',null,'card project');const thumb=el('div',null,'thumb');if(p.image){const im=el('img');im.src=p.image;im.alt=p.title;thumb.append(im);}else thumb.textContent=['≡','⌁','◇','▣','⌘'][i%5];const b=el('div',null,'project-body');b.append(el('h3',p.title),el('p',p.description),el('p','Tools: '+p.tools,'tag'),el('p','Skills: '+p.skills,'tag'));const a=el('div',null,'actions');a.append(btn('View project',()=>showDetail(p.title,p.description+' Tools: '+p.tools+'. Skills: '+p.skills+'.',p.image)));if(p.repo)a.append(link('GitHub repository ↗',p.repo));else a.append(el('span','Repository coming soon','muted'));b.append(a);c.append(thumb,b);$('project-grid').append(c);});
for(const t of training){const c=el('article',null,'card');c.append(el('h3',t.name),el('p',t.detail,'muted'));const gallery=el('div',null,'certs');for(const cert of t.certificates){const b=btn('',()=>showDetail(t.name,'Certificate',cert));const im=el('img');im.src=cert;im.alt=t.name+' certificate';b.append(im);gallery.append(b);}c.append(gallery);if(!t.certificates.length)c.append(el('small','Certificate gallery to be updated','muted'));$('training-grid').append(c);}
for(const [title,desc] of experience){const c=el('article',null,'entry');c.append(el('h3',title),el('p',desc));$('timeline').append(c);}
$('contact-form').onsubmit=e=>{e.preventDefault();if(!profile.email){$('form-status').textContent='Contact email is not configured yet.';return;}const subject=encodeURIComponent('Portfolio enquiry from '+$('name').value);const body=encodeURIComponent($('message').value+'\n\nFrom: '+$('name').value+'\nEmail: '+$('email').value);location.href=`mailto:${profile.email}?subject=${subject}&body=${body}`;$('form-status').textContent='Your email app should open with the message. Please send it there.';};
