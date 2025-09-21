(function(){
  const menuToggle=document.getElementById('menuToggle');
  const nav=document.getElementById('primaryNav');
  menuToggle.addEventListener('click',()=>{
    const expanded=menuToggle.getAttribute('aria-expanded')==='true';
    menuToggle.setAttribute('aria-expanded',String(!expanded));
    nav.hidden=expanded;
  });
})();