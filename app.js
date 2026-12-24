(() => {
  const config = window.albumConfig;
  const byId = id => document.getElementById(id);
  const audio = byId("audio");
  const button = byId("musicButton");
  const label = byId("musicLabel");
  const toast = byId("toast");
  let toastTimer;

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4200);
  }

  function calendarDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return null;
    const date = new Date(value + "T00:00:00Z");
    return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : date;
  }

  const start = calendarDate(config.dataInicio);
  if (start) {
    const today = new Date();
    const todayUTC = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    const days = Math.floor((todayUTC - start.getTime()) / 86400000);
    if (days >= 0) byId("days").textContent = days.toLocaleString("pt-BR");
  }

  if (config.fotoCapa) {
    document.querySelector(".polaroid img").src = config.fotoCapa;
  }
  byId("letterText").textContent = config.carta || "";
  const moments = Array.isArray(config.momentos) ? config.momentos : [];
  const gallery = Array.isArray(config.galeria) ? config.galeria : [];
  byId("count").textContent = gallery.length.toLocaleString("pt-BR");

  moments.forEach((moment, index) => {
    const article = document.createElement("article");
    article.className = "moment";
    const image = document.createElement("img");
    image.className = "moment-image";
    image.src = moment.foto;
    image.alt = moment.legenda || moment.titulo || "Foto do álbum";
    image.loading = "lazy";
    const copy = document.createElement("div");
    copy.className = "moment-copy";
    const tag = document.createElement("div");
    tag.className = "moment-tag";
    const date = calendarDate(moment.data);
    tag.textContent = date
      ? new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date)
      : "Memória " + String(index + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = moment.titulo || "";
    const text = document.createElement("p");
    text.textContent = moment.texto || "";
    copy.append(tag, title, text);
    article.append(image, copy);
    byId("momentList").append(article);
  });

  gallery.forEach((source, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-photo";
    const image = document.createElement("img");
    image.src = source;
    image.alt = "Fotografia " + (index + 1) + " do nosso álbum";
    image.loading = "lazy";
    figure.append(image);
    byId("gallery").append(figure);
  });

  label.textContent = config.tituloMusica || "Nossa música";
  if (config.musica) audio.src = config.musica;
  function updateMusicState() {
    const playing = !audio.paused;
    button.setAttribute("aria-pressed", String(playing));
    label.textContent = playing ? "Pausar música" : (config.tituloMusica || "Nossa música");
  }
  button.addEventListener("click", async () => {
    if (!config.musica) {
      notify("A música ainda não foi adicionada ao álbum.");
      return;
    }
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      await audio.play();
    } catch {
      notify("Não foi possível tocar a música. Confira o arquivo de áudio.");
    }
  });
  audio.addEventListener("play", updateMusicState);
  audio.addEventListener("pause", updateMusicState);
})();
