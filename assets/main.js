document.addEventListener('DOMContentLoaded',function(){
  var rev=document.querySelectorAll('.reveal');
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:0.12}):null;
  if(io){rev.forEach(function(r){io.observe(r);});}else{rev.forEach(function(r){r.classList.add('in');});}

  var nav=document.querySelector('.site-nav');
  if(nav&&nav.querySelectorAll('.pill').length>1){
    var cur=window.location.pathname.split('/').pop()||'index.html';
    nav.querySelectorAll('.pill').forEach(function(p){if(p.getAttribute('href')===cur)p.classList.add('active');});
  }
});