(function(){
  'use strict';
  document.querySelectorAll('.footer .f-col').forEach(function(col,i){
    var heading=col.querySelector('h4'), list=col.querySelector('ul');
    if(!heading || !list) return;
    var title=heading.textContent.trim(), span=document.createElement('span');
    span.className='footer-title'; span.textContent=title;
    var button=document.createElement('button');
    button.type='button'; button.className='footer-toggle'; button.textContent=title;
    list.id='footer-list-'+i;
    button.setAttribute('aria-controls',list.id);
    button.setAttribute('aria-expanded','false');
    button.addEventListener('click',function(){
      var expanded=col.classList.toggle('expanded');
      button.setAttribute('aria-expanded',String(expanded));
    });
    heading.replaceChildren(span,button);
  });
  var footer=document.querySelector('.footer');
  if(footer) footer.classList.add('footer-ready');
  function revealContact(){
    var list=footer && footer.querySelector('.f-contact');
    var col=list && list.closest('.f-col');
    if(!col) return;
    col.classList.add('expanded');
    var button=col.querySelector('.footer-toggle');
    if(button) button.setAttribute('aria-expanded','true');
  }
  if(location.hash==='#contact') revealContact();
  window.addEventListener('hashchange',function(){if(location.hash==='#contact') revealContact();});
  document.addEventListener('click',function(e){
    var link=e.target.closest('a[href$="#contact"]');
    if(link && (link.pathname===location.pathname || link.pathname.endsWith('/index.html') && location.pathname.endsWith('/'))) revealContact();
  });
})();
