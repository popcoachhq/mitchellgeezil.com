// The menu for every page on mitchellgeezil.com. Change it here and it changes everywhere.
// It stays at the top while you scroll. The padding and the shadow fill the strip above it in Safari, so no text shows there.
// Each page loads it as the first thing in <body>: <script src="/menu.js"></script>
(function(){
  var items=[
    ['What I do','/#what-i-do'],
    ['About me','/#about'],
    ['What I built','/work/'],
    ['Road to 10K','/10k/'],
    ['2027 goals','/2027/'],
    ['Contact me','/#contact'],
    ['LinkedIn','https://www.linkedin.com/in/mitchellgeezil/']
  ];
  var css='.menu{--m-bg:#F7F4EF;--m-fg:#1A1140;--m-rule:#D8D3C8;position:sticky;top:0;z-index:20;background:var(--m-bg);color:var(--m-fg);border-bottom:1px solid var(--m-rule);box-shadow:0 -200px 0 var(--m-bg);padding-top:env(safe-area-inset-top,0px);margin:0;text-align:left;font:500 15px/1.5 Figtree,ui-sans-serif,system-ui,sans-serif;letter-spacing:0;-webkit-font-smoothing:antialiased}'
  +'@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .menu{--m-bg:#141020;--m-fg:#F3EFE8;--m-rule:#2F2944}}'
  +'.menu *{box-sizing:border-box}'
  +'.menu nav{max-width:1120px;margin:0 auto;padding:14px max(24px,env(safe-area-inset-right,0px)) 14px max(24px,env(safe-area-inset-left,0px));display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px 24px}'
  +'.menu a{color:var(--m-fg);text-decoration:none;font-weight:500}.menu a:hover{color:#FF5A3C}'
  +'.menu a:focus-visible{outline:2px solid currentColor;outline-offset:3px}'
  +'.menu .menu-me{font-size:18px;font-weight:800;letter-spacing:-.02em}'
  +'.menu div{display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px}'
  +'.menu .menu-contact{background:var(--m-fg);color:var(--m-bg);border-radius:999px;padding:8px 16px}.menu .menu-contact:hover{background:#FF5A3C;color:#fff}'
  +'@media(max-width:900px){.menu{font-size:14px}.menu nav{padding-top:8px;padding-bottom:8px;gap:2px 24px}.menu div{gap:2px 12px}.menu .menu-contact{padding:3px 12px}}'
  // Links to a spot on the page stop below the menu, not under it.
  +'html{scroll-padding-top:var(--menu-h,68px)}h2[id]{scroll-margin-top:12px!important}';
  var links=items.map(function(i){
    var out=i[1].indexOf('http')===0;
    return '<a href="'+i[1]+'"'+(i[1]==='/#contact'?' class="menu-contact"':'')+(out?' target="_blank" rel="noopener"':'')+'>'+i[0]+'</a>';
  }).join('');
  var old=document.querySelector('header.bar');if(old)old.remove();
  var style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
  document.body.insertAdjacentHTML('afterbegin','<header class="menu"><nav aria-label="Main"><a class="menu-me" href="/">Mitchell Geezil</a><div>'+links+'</div></nav></header>');
  var menu=document.querySelector('.menu'),size=function(){document.documentElement.style.setProperty('--menu-h',menu.offsetHeight+'px')};
  size();if(window.ResizeObserver)new ResizeObserver(size).observe(menu);
})();
