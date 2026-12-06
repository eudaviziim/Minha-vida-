document.addEventListener("DOMContentLoaded", function () {

  const galeria = document.querySelector(".galeria");
  const imagens = document.querySelectorAll(".galeria img");

  const telaCheia = document.getElementById("telaCheia");
  const imgGrande = document.getElementById("imgGrande");
  const fechar = document.getElementById("fechar");
  const loadingFoto = document.getElementById("loadingFoto");

  let modalAberto = false;
  let imagemAtual = null;

  const imagemVazia =
    "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

  /* CARREGAMENTO DAS FOTOS */

  imagens.forEach(function (img) {
    img.src = imagemVazia;
    img.loading = "lazy";
    img.decoding = "async";
  });

  function carregarImagem(img) {
    if (!img.dataset.src) return;

    const endereco = img.dataset.src;

    img.src = endereco;
    img.removeAttribute("data-src");

    img.addEventListener("load", function () {
      img.classList.add("carregada");
    }, { once: true });

    img.addEventListener("error", function () {
      img.classList.add("carregada");
    }, { once: true });
  }

  if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver(function (entradas, observer) {

      entradas.forEach(function (entrada) {

        if (!entrada.isIntersecting) return;

        const img = entrada.target;

        carregarImagem(img);
        observer.unobserve(img);

      });

    }, {
      rootMargin: "400px 0px",
      threshold: 0.01
    });

    imagens.forEach(function (img) {
      observador.observe(img);
    });

  } else {

    imagens.forEach(carregarImagem);

  }

  /* ABRIR FOTO */

  galeria.addEventListener("click", function (evento) {

    const img = evento.target.closest("img");

    if (!img) return;

    const endereco = img.dataset.src || img.src;

    if (!endereco || endereco === imagemVazia) return;

    imagemAtual = img;
    modalAberto = true;

    telaCheia.classList.add("ativo");
    document.body.classList.add("no-scroll");

    imgGrande.classList.remove("foto-pronta");
    imgGrande.removeAttribute("src");

    loadingFoto.classList.add("ativo");

    const imagem = new Image();

    imagem.onload = function () {

      if (!modalAberto) return;

      imgGrande.src = endereco;
      imgGrande.alt = img.alt || "Imagem ampliada";

      imgGrande.classList.add("foto-pronta");
      loadingFoto.classList.remove("ativo");

    };

    imagem.onerror = function () {
      loadingFoto.classList.remove("ativo");
    };

    imagem.src = endereco;

  });

  /* FECHAR FOTO */

  function fecharModal() {

    modalAberto = false;

    telaCheia.classList.remove("ativo");
    document.body.classList.remove("no-scroll");

    imgGrande.classList.remove("foto-pronta");
    loadingFoto.classList.remove("ativo");

    setTimeout(function () {
      if (!modalAberto) {
        imgGrande.removeAttribute("src");
      }
    }, 350);

  }

  fechar.addEventListener("click", fecharModal);

  telaCheia.addEventListener("click", function (evento) {

    if (evento.target === telaCheia) {
      fecharModal();
    }

  });

  /* TECLADO */

  document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape" && modalAberto) {
      fecharModal();
    }

  });

  /* ANIMAÇÃO DE ENTRADA */

  if ("IntersectionObserver" in window) {

    const observadorEntrada = new IntersectionObserver(function (entradas) {

      entradas.forEach(function (entrada) {

        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
        }

      });

    }, {
      threshold: 0.1
    });

    imagens.forEach(function (img) {
      observadorEntrada.observe(img);
    });

  }

});