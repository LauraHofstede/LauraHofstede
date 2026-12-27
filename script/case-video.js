/* ====== CASE-VIDEO: video's spelen pas als ze in beeld zijn ======
 * Elke <video> in .case-image start pas als hij voor de helft in beeld is
 * en pauzeert weer als je eruit scrollt. Zet dus GEEN autoplay op de video.
 */
(function () {
  const videos = document.querySelectorAll('.case-image video');
  if (!videos.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting) video.play().catch(() => {}); // play kan geweigerd worden, dan niets
      else video.pause();
    });
  }, { threshold: 0.5 });

  videos.forEach(video => {
    video.muted = true;                    // zonder geluid mag een browser altijd afspelen
    observer.observe(video);
  });
})();
