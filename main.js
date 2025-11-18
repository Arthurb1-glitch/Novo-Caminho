//Atualiza o ano no rodapé 
document.addEventListener("DOMContentLoaded", () => {
  const ano = document.getElementById("ano");
  if (ano) {
    ano.textContent = new Date().getFullYear();
  }
});

//Menu Mobile
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn-hamburger");
  const mobile = document.getElementById("mobile-menu");

  if (btn && mobile) {
    btn.addEventListener("click", () => {
      mobile.classList.toggle("active");
      btn.setAttribute(
        "aria-expanded",
        mobile.classList.contains("active") ? "true" : "false"
      );
    });

    mobile.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobile.classList.remove("active");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }
});

//Carrossel manual (index)
document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("carousel-track");
  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  if (!track || !prevBtn || !nextBtn) return;

  const slides = track.querySelectorAll("img");
  let currentIndex = 0;

  function updateCarousel() {
 const slideWidth = slides[0].getBoundingClientRect().width;
  track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}

  function goTo(index) {
    const total = slides.length;
    currentIndex = (index + total) % total;
    updateCarousel();
  }

  prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
  nextBtn.addEventListener("click", () => goTo(currentIndex + 1));

  // Swipe para mobile
  let startX = null;
  track.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener("touchend", e => {
    if (startX === null) return;
    const endX = e.changedTouches[0].clientX;
    const deltaX = endX - startX;
    if (Math.abs(deltaX) > 50) {
      if (deltaX < 0) goTo(currentIndex + 1);
      else goTo(currentIndex - 1);
    }
    startX = null;
  }, { passive: true });

  updateCarousel();
  window.addEventListener("load", updateCarousel);
});

//Animação dos cards genéricos
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector(".grid.animate");
  if (!grid) return;
  const cards = grid.querySelectorAll(".card");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    cards.forEach(card => observer.observe(card));
  } else {
    cards.forEach(card => card.classList.add("show"));
  }
});

// Efeito cascata cards líderes
document.addEventListener("DOMContentLoaded", () => {
  const containers = document.querySelectorAll(".lideres-grid");
  if (!containers.length) return;

  containers.forEach(container => {
    const cards = Array.from(container.querySelectorAll(".card"));
    const step = 150; // ms entre cada card
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${i * step}ms`;
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          container.classList.add("reveal");
          io.unobserve(container);
        }
      }, { threshold: 0.2 });
      io.observe(container);
    } else {
      container.classList.add("reveal");
    }
  });
});

// Destaque página atual no menu
document.addEventListener("DOMContentLoaded", () => {
  // Pega o caminho da URL atual (ex: "/contato.html" ou "/sobre/")
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll(".menu a");

  links.forEach(link => {
    // A propriedade 'pathname' do próprio link já retorna o caminho formatado
    if (link.pathname === currentPath) {
      link.classList.add("active");
    }

    if (currentPath === "/" && (link.pathname === "/index.html" || link.pathname === "/")) {
      // Encontra o link da home e o ativa
      const homeLink = document.querySelector('.menu a[href="/"], .menu a[href="index.html"]');
      if (homeLink) {
        homeLink.classList.add("active");
      }
    }
  });
});

// Ajuste forms M.I
window.addEventListener("message", function (e) {
  if (typeof e.data === "string" && e.data.indexOf("height:") === 0) {
    const form = document.getElementById("googleForm");
    if (form) {
      form.style.height = e.data.replace("height:", "") + "px";
    }
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("googleForm");
  if (form) {
    form.style.height = "1500px";
  }
});
