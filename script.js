const MP_BRAZIL_URL = "https://trk.resiliencemedia.tech/c/6b06b9a400175d477857?aff=jimmy";

function handleJoin() {
  window.location.href = MP_BRAZIL_URL;
}

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");

  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("navbar-scrolled", window.scrollY > 16);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  const revealTargets = document.querySelectorAll(".reveal, .feature-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el, index) => {
    const delay = el.classList.contains("feature-card")
      ? (index % 4) * 90
      : Math.min(index * 70, 320);
    el.style.transitionDelay = `${delay}ms`;
    observer.observe(el);
  });
});
