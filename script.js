// Comportamentos da navegação e do formulário
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = menuToggle.querySelector("i");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id], footer[id]")];

  // Fundo translúcido após iniciar a rolagem
  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Menu hambúrguer acessível
  const closeMenu = () => {
    mobileMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    menuIcon.className = "fa-solid fa-bars";
  };

  menuToggle.addEventListener("click", () => {
    const willOpen = !mobileMenu.classList.contains("open");
    mobileMenu.classList.toggle("open", willOpen);
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    menuToggle.setAttribute("aria-label", willOpen ? "Fechar menu" : "Abrir menu");
    menuIcon.className = willOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  });

  document.querySelectorAll(".mobile-link, #mobile-menu .btn-gold").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Destaca o link da seção visível
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

  sections.forEach((section) => observer.observe(section));

  // Geração do link de WhatsApp sem abrir pop-up
  const form = document.getElementById("appointment-form");
  const generateButton = document.getElementById("generate-whatsapp");
  const formStatus = document.getElementById("form-status");
  const whatsappLink = document.getElementById("whatsapp-link");
  const whatsappNumber = "5511996892830";

  generateButton.addEventListener("click", () => {
    const fields = [...form.querySelectorAll("input[required], textarea[required]")];
    let valid = true;

    whatsappLink.classList.add("hidden");
    whatsappLink.removeAttribute("href");

    fields.forEach((field) => {
      const empty = field.value.trim() === "";
      field.classList.toggle("invalid", empty);
      if (empty) valid = false;
    });

    if (!valid) {
      formStatus.textContent = "Por favor, preencha todos os campos.";
      formStatus.style.color = "#b56c65";
      return;
    }

    const nome = form.querySelector('[name="nome"]').value.trim();
    const telefone = form.querySelector('[name="telefone"]').value.trim();
    const mensagem = form.querySelector('[name="mensagem"]').value.trim();
    const whatsappMessage = [
      "Olá, Dra. Rebeca!",
      "",
      `Nome: ${nome}`,
      `Telefone: ${telefone}`,
      `Mensagem: ${mensagem}`
    ].join("\n");

    try {
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
      whatsappLink.href = whatsappUrl;
      whatsappLink.classList.remove("hidden");
      formStatus.textContent = "Mensagem pronta. Use o link abaixo para enviar.";
      formStatus.style.color = "#8a7651";
    } catch (error) {
      formStatus.textContent = "Não foi possível gerar o link. Tente novamente.";
      formStatus.style.color = "#b56c65";
    }
  });

  fieldsClearValidation(form);

  document.getElementById("current-year").textContent = new Date().getFullYear();
});

function fieldsClearValidation(form) {
  const whatsappLink = document.getElementById("whatsapp-link");
  const formStatus = document.getElementById("form-status");

  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("invalid");
      whatsappLink.classList.add("hidden");
      whatsappLink.removeAttribute("href");
      formStatus.textContent = "";
    });
  });
}
