(function(){
  const links = document.querySelectorAll('.nav-link');
  const ids = ['home','quem-somos','servicos','cases','contato'];
  const sections = ids.map(id=>document.getElementById(id)).filter(Boolean);
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const id = e.target.id;
        document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold:[0,0.3,0.6,1]});
  sections.forEach(s=>io.observe(s));
})();