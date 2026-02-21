document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".js-fade");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  targets.forEach((target) => {
    observer.observe(target);
  });
});

window.addEventListener('load', () => {
  const images = document.querySelectorAll('.fv-image');

  images.forEach((img, index) => {
    setTimeout(() => {
      img.style.opacity = '1';
      img.style.transform = 'translateX(0)';
      img.style.transition = '0.9s ease';
    }, index * 180);
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".fade-up");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // 一度だけ
        }
      });
    },
    {
      rootMargin: "0px 0px -80px 0px",
      threshold: 0
    }
  );

  targets.forEach(target => observer.observe(target));
});


document.querySelectorAll(".faq-list dt").forEach(dt=>{
  dt.addEventListener("click",()=>{

    const answer = dt.nextElementSibling;

    dt.classList.toggle("active");

    if(answer.style.display === "block"){
      answer.style.display = "none";
    }else{
      answer.style.display = "block";
    }

  });
});


/* =================================
   SP header：スクロール方向で表示
================================= */

document.addEventListener("DOMContentLoaded", () => {

  const siteHeader = document.querySelector(".site-header");

  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {

    if(window.innerWidth > 768) return;

    const currentScroll = window.scrollY;

    if(currentScroll < 120){
      siteHeader.classList.remove("is-show");
      lastScrollY = currentScroll;
      return;
    }

    if(currentScroll < lastScrollY){
      siteHeader.classList.add("is-show");
    }

    if(currentScroll > lastScrollY){
      siteHeader.classList.remove("is-show");
    }

    lastScrollY = currentScroll;

  });

});
