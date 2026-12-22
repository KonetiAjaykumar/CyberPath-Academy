(function(){
  const key='cyberpath-theme';
  let theme='light';
  try{if(localStorage.getItem(key)==='dark')theme='dark';}catch{}
  const root=document.documentElement;
  const apply=()=>{
    root.dataset.theme=theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#101827':'#ffffff');
    const button=document.getElementById('theme-toggle');
    if(button){const dark=theme==='dark';button.setAttribute('aria-pressed',String(dark));const label=dark?'Switch to light theme':'Switch to dark theme';button.setAttribute('aria-label',label);button.title=label;}
  };
  apply();
  document.addEventListener('DOMContentLoaded',()=>{
    apply();
    document.getElementById('theme-toggle')?.addEventListener('click',()=>{
      theme=theme==='light'?'dark':'light';
      try{localStorage.setItem(key,theme)}catch{}
      apply();
    });
  });
})();
