// Centrage et déplacements
document.addEventListener("DOMContentLoaded", () => {
  const viewport = document.getElementById("viewport");
  const home = document.getElementById("home");
  const body = document.body;

  const HOME_ZOOM = 3.5;
  const SECTION_ZOOM = 2.2;

  viewport.style.transformOrigin = "0 0";

// --- Calcule la position d'une section dans le repère du viewport ---
  function getOffsetInContainer(el, container) {
    let x = 0, y = 0;
    let node = el;
    while (node && node !== container) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent;
    }
    return {
      x,
      y,
      w: el.offsetWidth,
      h: el.offsetHeight
    };
  }

// --- Centre la caméra sur une section ---
  function centerOn(el, z) {
    const { x, y, w, h } = getOffsetInContainer(el, viewport);
    const x0 = x + w / 2;
    const y0 = y + h / 2;

    const cx = viewport.clientWidth / 2;
    const cy = viewport.clientHeight / 2;

    const tx = cx - z * x0;
    const ty = cy - z * y0;

    viewport.style.transform = `translate(${tx}px, ${ty}px) scale(${z})`;
    
    const navLinks = document.querySelectorAll('#nav a:not([href="#home"])');
    if (el === document.querySelector("main") || el.id === "home") {
      navLinks.forEach(link => link.classList.add('hide-tabs'));
    } else {
      navLinks.forEach(link => {
        link.classList.remove('hide-tabs');
        if (link.getAttribute('href') === `#${el.id}`) {
          link.classList.add('active-section');
        } else {
          link.classList.remove('active-section');
        }
      });
    }
  }

  let currentTarget = home;
  let currentZoom = HOME_ZOOM;

window.addEventListener("load", () => {
  const main = document.querySelector("main");

  requestAnimationFrame(() => {
    centerOn(main, HOME_ZOOM);
  });
});

// --- Navigation entre les sections ---
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const id = link.getAttribute("href").slice(1);
    const main = document.querySelector("main");
    const target = document.getElementById(id);
    if (!target) return;

    let z, targetEl;
    if (id === "home") {
      targetEl = main;
      z = HOME_ZOOM;
    } else {
      targetEl = target;
      z = SECTION_ZOOM;
    }

    // Retirer la classe 'active' des sections
    document.querySelectorAll('section').forEach(section => {
      section.classList.remove('active');
    });
    
    // Ajouter la classe 'active' uniquement à la section cible (sauf pour la home)
    if (target && id !== 'home') {
      target.classList.add('active');
    }
    
    centerOn(targetEl, z);
    currentTarget = targetEl;
    currentZoom = z;
    history.replaceState(null, "", `#${id}`);
  });
});

// --- Recentrage au redimensionnement ---
  window.addEventListener("resize", () => {
    centerOn(currentTarget, currentZoom);
  });
});

document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll(".card");
    const presentations = document.querySelectorAll(".presentation-contenu");

    
    document.addEventListener('click', function(event) {
        let isClickInsideCard = false;
        cards.forEach(card => {
            if (card.contains(event.target)) {
                isClickInsideCard = true;
            }
        });

        let isClickInsidePresentation = false;
        presentations.forEach(presentation => {
            if (presentation.contains(event.target)) {
                isClickInsidePresentation = true;
            }
        });

        if (!isClickInsideCard && !isClickInsidePresentation) {
            presentations.forEach(p => p.classList.remove('active'));
        }
    });

    cards.forEach((card, index) => {
        card.addEventListener("click", (e) => {
            e.stopPropagation();
            const isActive = presentations[index].classList.contains('active');
            presentations.forEach(p => p.classList.remove("active"));
            if (!isActive) {
                presentations[index].classList.add("active");
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const events = document.querySelectorAll(".event");
  const infos = document.querySelectorAll(".info-event");

  // Masquer toutes les divs au départ
  infos.forEach(info => info.style.display = "none");

  // Fermer les infos quand on clique ailleurs
  document.addEventListener('click', function(event) {
    let isClickInsideEvent = false;
    events.forEach(eventEl => {
      if (eventEl.contains(event.target)) {
        isClickInsideEvent = true;
      }
    });

    let isClickInsideInfo = false;
    infos.forEach(info => {
      if (info.contains(event.target)) {
        isClickInsideInfo = true;
      }
    });

    if (!isClickInsideEvent && !isClickInsideInfo) {
      infos.forEach(info => {
        info.style.display = "none";
        info.classList.remove("active");
      });
    }
  });

  events.forEach((event, index) => {
    event.addEventListener("click", (e) => {
      e.stopPropagation();
      const targetId = event.dataset.target;
      const targetDiv = document.getElementById(targetId);
      
      // Cacher toutes les autres infos
      infos.forEach(info => {
        if (info !== targetDiv) {
          info.style.display = "none";
          info.classList.remove("active");
        }
      });

      // Afficher ou masquer la div cible
      if (targetDiv) {
        const isVisible = targetDiv.style.display === "block";
        targetDiv.style.display = isVisible ? "none" : "block";
        if (!isVisible) {
          targetDiv.classList.add("active");
        } else {
          targetDiv.classList.remove("active");
        }
      }
    });
  });
});

/* --------- MENU BURGER --------- */
document.addEventListener("DOMContentLoaded", () => {
    const burger = document.getElementById("burger");
    const menu = document.getElementById("burger-menu");

    burger.addEventListener("click", () => {
        menu.classList.toggle("open");
    });

    // fermer quand on clique sur un lien
    document.querySelectorAll("#burger-menu a").forEach(link => {
        link.addEventListener("click", () => menu.classList.remove("open"));
    });

    // fermer en cliquant hors menu
    document.addEventListener("click", (e) => {
        if (!menu.contains(e.target) && !burger.contains(e.target)) {
            menu.classList.remove("open");
        }
    });
});