let activeAnimationId: number | null = null;

export function smoothScrollTo(targetId: string, duration = 650, offset = 76) {
  if (typeof window === "undefined") return;

  // Batalkan animasi sebelumnya jika user mengklik menu lain saat masih scrolling
  if (activeAnimationId !== null) {
    cancelAnimationFrame(activeAnimationId);
    activeAnimationId = null;
  }

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );

  let targetY = 0;

  if (targetId === "top") {
    targetY = 0;
  } else {
    const target = document.getElementById(targetId);
    if (!target) return;
    targetY = Math.min(
      Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset),
      maxScroll
    );
  }

  const startY = window.scrollY;
  const distance = targetY - startY;

  if (Math.abs(distance) < 2) return;

  let startTime: number | null = null;
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  const step = (currentTime: number) => {
    if (startTime === null) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    window.scrollTo(0, startY + distance * easeOutCubic(progress));

    if (elapsed < duration) {
      activeAnimationId = requestAnimationFrame(step);
    } else {
      activeAnimationId = null;
      window.history.replaceState(
        null,
        "",
        targetId === "top" ? "/" : `#${targetId}`
      );
    }
  };

  activeAnimationId = requestAnimationFrame(step);
}
