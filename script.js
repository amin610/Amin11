(function(){
  const video = document.getElementById('bgVideo');
  const toggleBtn = document.getElementById('toggleVideo');
  const downloadBtn = document.getElementById('downloadBtn');
  const copyEmail = document.getElementById('copyEmail');
  const copyPhone = document.getElementById('copyPhone');
}
  function setToggleLabel(){
    if(video && video.paused){
      toggleBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M6 4l12 8-12 8V4z" fill="currentColor"></path></svg> Play';
    } else {
      toggleBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"></path></svg> Pause';
    }
  }

  toggleBtn.addEventListener('click', () => {
    if(!video) return;
    if(video.paused) { video.play().catch(()=>{}); }
    else { video.pause(); }
    setToggleLabel();
  });

  video.addEventListener('play', setToggleLabel);
  video.addEventListener('pause', setToggleLabel);
  setTimeout(setToggleLabel, 300);

downloadBtn.addEventListener('click', () => }
        window.prin
