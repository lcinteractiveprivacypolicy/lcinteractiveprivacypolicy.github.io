(function(){
  var html=document.documentElement,btns=document.querySelectorAll('.lang button');
  function set(l){
    html.lang=l;
    btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===l?'true':'false')});
    try{localStorage.setItem('lc-lang',l)}catch(e){}
  }
  btns.forEach(function(b){b.addEventListener('click',function(){set(b.dataset.set)})});
  var l=null;try{l=localStorage.getItem('lc-lang')}catch(e){}
  if(!l)l=((navigator.language||'fr').slice(0,2)==='fr')?'fr':'en';
  set(l);
})();
