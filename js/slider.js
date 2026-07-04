document.querySelectorAll('.marquee-track').forEach((track) => {
  const clone = track.innerHTML;
  track.insertAdjacentHTML('beforeend', clone);
});
