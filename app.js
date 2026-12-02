document.documentElement.dataset.theme =
  document.documentElement.dataset.theme || "dark";
const $ = (s) => document.querySelector(s);
document.addEventListener("click", (e) => {
  const b = e.target.closest(".btn");
  if (!b) return;
  const r = b.getBoundingClientRect(),
    s = Math.max(r.width, r.height),
    c = document.createElement("span");
  c.className = "rip";
  c.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.appendChild(c);
  setTimeout(() => c.remove(), 600);
});
const io = new IntersectionObserver(
  (es) =>
    es.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("in");
        x.target
          .querySelectorAll(".bar i")
          .forEach((i) => (i.style.width = i.dataset.w + "%"));
        io.unobserve(x.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll("section:not(.hero)").forEach((s) => {
  s.classList.add("rv");
  io.observe(s);
});
document.querySelectorAll(".piece").forEach(
  (p) =>
    (p.onclick = () => {
      $("#piece").value = p.dataset.piece;
      $("#contact").scrollIntoView({ behavior: "smooth" });
      $("[name=nom]").focus({ preventScroll: true });
    }),
);
$("#cvBtn").onclick = () => ($("#cv").hidden = false);
$("#cvX").onclick = () => ($("#cv").hidden = true);
$("#cv").onclick = (e) => {
  if (e.target.id === "cv") e.target.hidden = true;
};
function go(u, t) {
  const a = document.createElement("a");
  a.href = u;
  if (t) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  document.body.appendChild(a);
  a.click();
  a.remove();
}
function formData() {
  const n = $("#fn").value.trim(),
    p = $("#piece").value,
    m = $("#fm").value.trim().slice(0, 500),
    s = $("#st");
  if (!n || !m) {
    s.textContent = "Merci d'indiquer votre nom et votre message.";
    (n ? $("#fm") : $("#fn")).focus();
    return null;
  }
  return {
    body:
      `Bonjour Fadel, je m'appelle ${n}.` +
      (p ? ` Je souhaite de l'aide pour : ${p}.` : "") +
      `\n\n${m}`,
    sub: p ? "Demande d'aide : " + p : "Message depuis le portfolio",
  };
}
$("#sendWa").onclick = () => {
  const d = formData();
  if (!d) return;
  $("#st").textContent =
    "Ouverture de WhatsApp… Appuyez sur Envoyer dans WhatsApp pour finir.";
  go("https://wa.me/2290155063358?text=" + encodeURIComponent(d.body), true);
};
$("#sendMail").onclick = () => {
  const d = formData();
  if (!d) return;
  let b = d.body,
    cut = false;
  const mk = (x) =>
    "mailto:fadel02092207@gmail.com?subject=" +
    encodeURIComponent(d.sub) +
    "&body=" +
    encodeURIComponent(x.replace(/\n/g, "\r\n"));
  let u = mk(b);
  while (u.length > 1900 && b.length > 80) {
    b = b.slice(0, -40);
    u = mk(b);
    cut = true;
  }
  $("#st").textContent = cut
    ? "Message raccourci pour votre messagerie. Pour un long message, utilisez WhatsApp ou « Ouvrir dans Gmail »."
    : "Ouverture de votre messagerie… Appuyez sur Envoyer. Pas de messagerie ? Utilisez « Ouvrir dans Gmail ».";
  go(u);
};
$("#sendGm").onclick = () => {
  const d = formData();
  if (!d) return;
  $("#st").textContent = "Ouverture de Gmail dans un nouvel onglet…";
  go(
    "https://mail.google.com/mail/?view=cm&fs=1&to=fadel02092207%40gmail.com&su=" +
      encodeURIComponent(d.sub) +
      "&body=" +
      encodeURIComponent(d.body),
    true,
  );
};
$("#yr").textContent = new Date().getFullYear();
const ph = new Image();
ph.onload = () => {
  const f = document.querySelector(".frame");
  if (f) {
    f.textContent = "";
    const a = ph.cloneNode();
    a.alt = "Fadel GADO OSSENI";
    a.width = 320;
    a.height = 320;
    f.appendChild(a);
  }
  const v = document.querySelector("div.avatar");
  if (v) {
    const b = ph.cloneNode();
    b.className = "avatar";
    b.alt = "Fadel GADO OSSENI";
    v.replaceWith(b);
  }
};
ph.src = "assets/photo.jpg";
(() => {
  const t = $("#typed"),
    w = [
      "étudiant en informatique",
      "créateur de sites web",
      "à la recherche d'un stage",
    ];
  let i = 0,
    j = 0,
    d = 0;
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  (function k() {
    const x = w[i];
    t.textContent = x.slice(0, j);
    if (!d && j < x.length) {
      j++;
      setTimeout(k, 70);
    } else if (!d) {
      d = 1;
      setTimeout(k, 1500);
    } else if (j > 0) {
      j--;
      setTimeout(k, 35);
    } else {
      d = 0;
      i = (i + 1) % w.length;
      setTimeout(k, 300);
    }
  })();
})();
$("#themeBtn").onclick = () => {
  const d = document.documentElement,
    c = d.dataset.theme || "dark";
  d.dataset.theme = c === "dark" ? "light" : "dark";
};
const rv = new IntersectionObserver(
  (es) =>
    es.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("in");
        rv.unobserve(x.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((s) => rv.observe(s));
const W = [
  "Étudiant en informatique",
  "Développeur web en formation",
  "Je vous guide dans vos démarches",
];
let wi = 0;
const T = $("#typed");
T.textContent = W[0];
setTimeout(() => T.classList.add("show"), 400);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
  setInterval(() => {
    T.classList.remove("show");
    setTimeout(() => {
      wi = (wi + 1) % W.length;
      T.textContent = W[wi];
      T.classList.add("show");
    }, 1000);
  }, 5000);

const so = new IntersectionObserver(
  (es) =>
    es.forEach((x) => {
      if (!x.isIntersecting) return;
      x.target.classList.add("go");
      x.target.querySelectorAll(".sk").forEach((k) => {
        const p = +k.dataset.p,
          n = k.querySelector(".num");
        k.querySelector(".rfg").style.strokeDashoffset = 276.46 * (1 - p / 100);
        const t0 = performance.now() + +k.dataset.d;
        (function f(t) {
          const q = Math.min(Math.max((t - t0) / 1700, 0), 1);
          n.textContent = Math.round(p * (1 - Math.pow(1 - q, 3)));
          if (q < 1) requestAnimationFrame(f);
        })(performance.now());
      });
      so.unobserve(x.target);
    }),
  { threshold: 0.25 },
);
document.querySelectorAll(".skills").forEach((s) => so.observe(s));

(function () {
  const L = document.querySelector(".tline"),
    F = document.querySelector(".tfill"),
    I = document.querySelectorAll(".tli");
  if (!L) return;
  let raf = 0;
  function up() {
    raf = 0;
    const y = innerHeight * 0.62,
      r = L.getBoundingClientRect();
    F.style.height = Math.max(0, Math.min(r.height, y - r.top)) + "px";
    I.forEach((i) => {
      const d = i.querySelector(".tdot").getBoundingClientRect();
      i.classList.toggle("on", d.top + d.height / 2 <= y);
    });
  }
  const q = () => {
    if (!raf) raf = requestAnimationFrame(up);
  };
  addEventListener("scroll", q, { passive: true });
  addEventListener("resize", q);
  up();
})();

(function () {
  const T = [...document.querySelectorAll(".ptile")],
    C = [...document.querySelectorAll(".fchip")],
    S = document.querySelector("#psearch"),
    E = document.querySelector("#pempty");
  if (!S) return;
  let cat = "all";
  function f() {
    const q = S.value.trim().toLowerCase();
    let n = 0;
    T.forEach((t) => {
      const ok =
        (cat === "all" || t.dataset.cat === cat) && t.dataset.name.includes(q);
      t.hidden = !ok;
      if (ok) n++;
    });
    E.hidden = n > 0;
  }
  C.forEach(
    (c) =>
      (c.onclick = () => {
        C.forEach((x) => x.classList.toggle("on", x === c));
        cat = c.dataset.cat;
        f();
      }),
  );
  S.oninput = f;
})();

document.querySelectorAll(".pthumbs").forEach(
  (g) =>
    (g.onclick = (e) => {
      const b = e.target.closest(".pth");
      if (!b) return;
      g.querySelectorAll(".pth").forEach((x) =>
        x.classList.toggle("on", x === b),
      );
      const m = g.closest(".pgal").querySelector(".pmain img");
      m.classList.add("sw");
      setTimeout(() => {
        m.src = b.dataset.src;
        m.classList.remove("sw");
      }, 200);
    }),
);

(function () {
  const H = document.querySelector("header"),
    B = $("#burger");
  if (B) {
    B.onclick = () => {
      const o = H.classList.toggle("open");
      B.setAttribute("aria-expanded", o);
    };
    document.querySelectorAll(".links a").forEach((a) =>
      a.addEventListener("click", () => {
        H.classList.remove("open");
        B.setAttribute("aria-expanded", "false");
      }),
    );
  }
  const C = $("#copyMail");
  if (C)
    C.onclick = async () => {
      const t = "fadel02092207@gmail.com",
        s = $("#copySt");
      let ok = false;
      try {
        await navigator.clipboard.writeText(t);
        ok = true;
      } catch (e) {
        try {
          const x = document.createElement("textarea");
          x.value = t;
          document.body.appendChild(x);
          x.select();
          ok = document.execCommand("copy");
          x.remove();
        } catch (e2) {}
      }
      s.textContent = ok
        ? "Adresse copiée : " + t
        : "Copie impossible. Mon adresse : " + t;
    };
  const P = $("#priv");
  $("#privBtn").onclick = (e) => {
    e.preventDefault();
    P.hidden = false;
  };
  $("#privX").onclick = () => (P.hidden = true);
  P.onclick = (e) => {
    if (e.target === P) P.hidden = true;
  };
  const T = $("#totop");
  const sc = () => T.classList.toggle("show", scrollY > 600);
  addEventListener("scroll", sc, { passive: true });
  sc();
  T.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
})();

(function () {
  const M = $("#pmodal");
  if (!M) return;
  const B = M.querySelector(".pmbody");
  function thumbs(r) {
    r.querySelectorAll(".pthumbs").forEach(
      (g) =>
        (g.onclick = (e) => {
          const b = e.target.closest(".pth");
          if (!b) return;
          g.querySelectorAll(".pth").forEach((x) =>
            x.classList.toggle("on", x === b),
          );
          const m = g.closest(".pgal").querySelector(".pmain img");
          m.classList.add("sw");
          setTimeout(() => {
            m.src = b.dataset.src;
            m.classList.remove("sw");
          }, 200);
        }),
    );
  }
  function close() {
    M.hidden = true;
    document.body.style.overflow = "";
  }
  document.querySelectorAll("#projets .proj").forEach((p) => {
    const bar = p.querySelector(".pbtn"),
      b = document.createElement("button");
    b.type = "button";
    b.className = "btn small detbtn";
    b.innerHTML = 'Voir les détails <span class="arrow">→</span>';
    bar.prepend(b);
    const open = () => {
      B.textContent = "";
      const c = p.cloneNode(true);
      c.classList.add("full");
      const d = c.querySelector(".detbtn");
      if (d) d.remove();
      B.appendChild(c);
      thumbs(c);
      M.hidden = false;
      document.body.style.overflow = "hidden";
      M.querySelector(".pmbox").scrollTop = 0;
    };
    b.onclick = open;
    const mm = p.querySelector(".pmain");
    if (mm) mm.onclick = open;
  });
  $("#pmx").onclick = close;
  M.onclick = (e) => {
    if (e.target === M) close();
  };
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !M.hidden) close();
  });
})();

(function () {
  const Q = [...document.querySelectorAll(".fq button")],
    T = $("#faQ"),
    A = $("#faA"),
    P = document.querySelector(".fa");
  if (!Q.length || !P) return;
  let cur = 0;
  function fill(i) {
    T.textContent = Q[i].querySelector("span+span").textContent;
    A.textContent = Q[i].dataset.a;
  }
  function show(i) {
    cur = i;
    Q.forEach((b, k) => {
      b.classList.toggle("on", k === i);
      b.setAttribute("aria-selected", k === i);
    });
    P.classList.remove("in");
    setTimeout(() => {
      fill(i);
      P.classList.add("in");
    }, 200);
  }
  Q.forEach(
    (b, k) =>
      (b.onclick = () => {
        if (k !== cur) show(k);
      }),
  );
  $("#faNext").onclick = () => show((cur + 1) % Q.length);
  fill(0);
  requestAnimationFrame(() => P.classList.add("in"));
})();

(function () {
  const L = $("#legal");
  if (L) {
    $("#legBtn").onclick = (e) => {
      e.preventDefault();
      L.hidden = false;
    };
    $("#legX").onclick = () => (L.hidden = true);
    L.onclick = (e) => {
      if (e.target === L) L.hidden = true;
    };
  }
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    ["#legal", "#priv", "#cv"].forEach((s) => {
      const m = $(s);
      if (m) m.hidden = true;
    });
  });
})();

(function () {
  const b = $("#cvBtn2");
  if (b)
    b.onclick = () => {
      $("#cv").hidden = false;
    };
})();
