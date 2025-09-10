export function setMeta({ title, description, coverImage, gaId }){
  if (title) document.title = title;
  const m = document.querySelector('meta[name="description"]');
  if (m && description) m.setAttribute('content', description);
  ensure('property','og:title', title);
  ensure('property','og:description', description);
  ensure('property','og:image', coverImage);
  ensure('name','twitter:title', title);
  ensure('name','twitter:description', description);
  ensure('name','twitter:image', coverImage);
  if (gaId){
    const s1 = document.createElement('script'); s1.async = true;
    s1.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(s1);
    const s2 = document.createElement('script');
    s2.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`;
    document.head.appendChild(s2);
  }
}
function ensure(type, name, content){
  if(!content) return;
  let el = document.querySelector(`meta[${type}="${name}"]`);
  if(!el){ el = document.createElement('meta'); el.setAttribute(type,name); document.head.appendChild(el); }
  el.setAttribute('content', content);
}