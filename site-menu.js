(() => {
  const pages = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "servicios", label: "Servicios", href: "servicios.html" },
    { id: "recomendaciones", label: "Recomendaciones", href: "recomendaciones.html" },
    { id: "sobre-mi", label: "Sobre mí", href: "sobre-mi.html" }
  ];

  const currentPage = document.body.dataset.page;
  const trigger = document.createElement("button");
  trigger.className = "menu-trigger";
  trigger.type = "button";
  trigger.setAttribute("aria-label", "Abrir menú de páginas");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", "site-menu-panel");
  trigger.innerHTML = "<span></span><span></span><span></span>";

  const backdrop = document.createElement("button");
  backdrop.className = "menu-backdrop";
  backdrop.type = "button";
  backdrop.tabIndex = -1;
  backdrop.setAttribute("aria-label", "Cerrar menú");

  const menu = document.createElement("nav");
  menu.className = "site-menu";
  menu.id = "site-menu-panel";
  menu.setAttribute("aria-label", "Páginas del sitio");
  menu.setAttribute("aria-hidden", "true");
  menu.inert = true;

  const heading = document.createElement("h2");
  heading.className = "menu-heading";
  heading.id = "site-menu-heading";
  heading.tabIndex = -1;
  heading.textContent = "Explora";
  menu.setAttribute("aria-labelledby", heading.id);

  const description = document.createElement("p");
  description.className = "menu-description";
  description.textContent = "Encuentra el espacio que necesitas.";

  const links = document.createElement("div");
  links.className = "menu-links";

  for (const page of pages) {
    const link = document.createElement("a");
    link.className = "menu-link";
    link.href = page.href;
    if (page.id === currentPage) {
      link.setAttribute("aria-current", "page");
    }

    const thumbnail = document.createElement("span");
    thumbnail.className = `menu-thumb menu-thumb--${page.id}`;
    thumbnail.setAttribute("aria-hidden", "true");

    const brand = document.createElement("span");
    brand.className = "thumb-brand";

    const previewBody = document.createElement("span");
    previewBody.className = "thumb-body";

    const visual = document.createElement("span");
    visual.className = "thumb-visual";

    const copy = document.createElement("span");
    copy.className = "thumb-copy";
    copy.innerHTML = "<i></i><i></i><i></i>";

    previewBody.append(visual, copy);
    thumbnail.append(brand, previewBody);

    const label = document.createElement("span");
    label.className = "menu-link-label";
    label.textContent = page.label;

    link.append(thumbnail, label);
    links.append(link);
  }

  menu.append(heading, description, links);
  document.body.prepend(backdrop, menu, trigger);

  let isOpen = false;

  function setOpen(open, restoreFocus) {
    isOpen = open;
    document.body.classList.toggle("site-menu-open", isOpen);
    trigger.setAttribute("aria-expanded", String(isOpen));
    trigger.setAttribute("aria-label", isOpen ? "Cerrar menú de páginas" : "Abrir menú de páginas");
    menu.setAttribute("aria-hidden", String(!isOpen));
    menu.inert = !isOpen;

    if (isOpen) {
      heading.focus();
    } else if (restoreFocus) {
      trigger.focus();
    }
  }

  trigger.addEventListener("click", () => {
    setOpen(!isOpen, isOpen);
  });

  backdrop.addEventListener("click", () => {
    setOpen(false, true);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen) {
      setOpen(false, true);
    }
  });
})();
