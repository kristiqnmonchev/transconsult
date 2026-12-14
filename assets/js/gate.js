/* =========================================================
   Transconsult — екран с код за достъп и избор на вариант
   Забележка: това е защита само в браузъра (за преглед/демо),
   не е истинска сигурност — кодът се вижда в изходния код.
   ========================================================= */
(function () {
  var PIN = "0910";
  var KEY = "transconsult-unlocked";
  var VKEY = "transconsult-variant";
  var root = document.documentElement;

  function get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  var unlocked = get(KEY) === "1";
  var variant = get(VKEY);
  if (variant !== "casual" && variant !== "corporate") variant = null;

  /* ---------- Свободен вариант: шрифтове, клас и текстове ---------- */
  var COPY = {
    "Счетоводна и данъчна кантора": "Здравейте! Ние сме Транс Консулт",
    "Отчетност, на която управлението може да разчита.": "Счетоводство без главоболия.",
    "Transconsult води счетоводството, данъците и работната заплата на дружества, за които точните числа и спазените срокове са условие за работа, а не пожелание.": "Поемаме фактурите, данъците и заплатите, за да имате време за бизнеса си. Говорим на човешки език и вдигаме телефона.",
    "Заявете среща": "Да се чуем",
    "Нашите услуги": "Вижте с какво помагаме",
    "Запитване": "Пишете ни",
    "години практика": "години опит",
    "обслужвани дружества": "фирми, с които работим",
    "специалисти в екипа": "души в екипа",
    "декларации, подадени в срок": "декларации, подадени навреме",
    "Практики": "С какво помагаме",
    "Пълен обхват на финансовата и данъчната функция.": "Всичко за финансите на фирмата на едно място.",
    "Всяка практика се води от ръководител с ясна лична отговорност. Клиентът знае кой отговаря за неговите отчети, кой го замества и до кого да се обърне при въпрос.": "За всяка услуга имате конкретен човек отсреща. Знаете на кого да звъннете и кой го замества, когато е в отпуск.",
    "Подробно": "Научете повече",
    "Технологии и изкуствен интелект": "Технологии",
    "Съвременни технологии в служба на сигурността и точността.": "Модерни инструменти, които пестят време.",
    "Transconsult работи с утвърдени дигитални системи и изкуствен интелект. Финансовата информация на всеки клиент се обменя и съхранява в защитена среда, с контролиран достъп и проследимост на всяко действие.": "Снимате фактурата с телефона и сте готови. Данните ви са на сигурно място, а числата си виждате, когато поискате.",
    "Кантората": "За нас",
    "Работим по правила, които могат да бъдат проверени.": "Подредени сме, за да сте спокойни.",
    "Всеки ангажимент започва с писмен обхват, календар на сроковете и определен отговорен съдружник. Така отчетността не зависи от един човек, а от процес.": "Всяко начало е с ясна уговорка: какво поемаме, до кога и кой отговаря. Така нищо не зависи от случайността.",
    "Повече за кантората": "Повече за нас",
    "Сектори": "За кого работим",
    "Познаваме спецификата на отрасъла, в който работите.": "Знаем как работи вашият бранш.",
    "Счетоводните правила са едни, но приложението им в транспорта, производството и търговията е различно. Екипите ни са организирани по сектори.": "Транспортът, производството и търговията имат своите особености. Работили сме с всички тях и знаем къде са подводните камъни.",
    "Хората, които отговарят за вашата отчетност.": "Запознайте се с екипа.",
    "Съдружниците и ръководителите на практики работят пряко с клиентите. Имената зад подписа са същите, с които разговаряте.": "Работите директно с хората, които водят счетоводството ви. Без посредници и без кол център.",
    "Целият екип": "Вижте всички",
    "Начин на работа": "Как започваме",
    "Как започва един ангажимент.": "Четири стъпки до подредено счетоводство.",
    "Нека обсъдим отчетността на вашето дружество.": "Хайде да поговорим за вашата фирма.",
    "Първата среща е без ангажимент и завършва с писмено предложение за обхват и срокове.": "Първият разговор е безплатен и не ви обвързва с нищо.",
    "Шест практики с ясен обхват и отговорност.": "С какво можем да помогнем.",
    "Можете да ни възложите цялата финансова функция или отделна практика. Във всеки случай обхватът е описан писмено, преди да започнем.": "Може да ни поверите всичко или само част от работата. И в двата случая знаете предварително какво получавате.",
    "Модели на работа": "Как работим заедно",
    "Възнаграждението се определя след встъпителната среща според обема на документите, броя на служителите и сложността на дейността.": "Цената уточняваме след първия разговор, според обема на документите и броя на служителите.",
    "Съдружници и ръководители на практики.": "Хората зад числата.",
    "Зад всеки ангажимент стои конкретен човек с име, квалификация и подпис. Това са хората, които водят практиките на кантората.": "Зад всеки клиент стои конкретен човек с име и телефон. Ето кои сме ние.",
    "Две десетилетия работа с числата на българския бизнес.": "Над двадесет години до българския бизнес.",
    "Transconsult е независима счетоводна и данъчна кантора. Работим с малък брой клиенти на съдружник, за да познаваме всяко дружество в детайли.": "Ние сме независима счетоводна кантора. Работим с ограничен брой клиенти, за да познаваме всеки от тях лично.",
    "Кантора, изградена около отговорността.": "Започнахме малки и останахме близо до клиента.",
    "Принципи": "В какво вярваме",
    "Три неща, които не подлежат на договаряне.": "Три неща, от които не отстъпваме.",
    "Стандарти на работа": "Какво включва",
    "Заявете встъпителна среща.": "Пишете ни, ще отговорим бързо.",
    "Опишете накратко дейността на дружеството. Ще се свържем с вас в рамките на един работен ден.": "Разкажете ни с две думи за фирмата си. Връщаме се при вас до един работен ден.",
    "Изпратете запитване": "Изпратете"
  };

  function swapCopy() {
    var els = document.querySelectorAll(
      ".eyebrow, .h1, .h2, .h3, .lead, .btn, .link-arrow, .stat-label, .cta p"
    );
    [].forEach.call(els, function (el) {
      if (el.children.length || el.closest(".gate")) return;
      var t = el.textContent.replace(/\s+/g, " ").trim();
      if (COPY.hasOwnProperty(t)) el.textContent = COPY[t];
    });
  }

  if (variant === "casual") {
    root.classList.add("v-casual");
    var f = document.createElement("link");
    f.rel = "stylesheet";
    f.href = "https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700&family=Rubik:wght@500;600;700&display=swap";
    document.head.appendChild(f);
    ready(swapCopy);
  }

  /* ---------- Стилове на екрана ---------- */
  var st = document.createElement("style");
  st.textContent =
    "html.locked body>*:not(.gate){visibility:hidden!important}" +
    "html.locked body{overflow:hidden}" +
    ".gate{position:fixed;inset:0;z-index:2000;display:grid;place-items:center;padding:20px;background:#0a1b33;overflow:hidden auto;font-family:'IBM Plex Sans',system-ui,sans-serif;font-feature-settings:'locl' 0;transition:opacity .6s cubic-bezier(.2,.8,.2,1),visibility .6s}" +
    ".gate.out{opacity:0;visibility:hidden}" +
    ".gate::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 31px,rgba(169,134,79,.07) 31px 32px);pointer-events:none}" +
    ".gate::after{content:'';position:absolute;width:560px;height:560px;border-radius:50%;background:#1d3a66;filter:blur(110px);opacity:.55;top:-220px;right:-160px;pointer-events:none}" +
    ".gate-box{position:relative;z-index:1;width:min(420px,100%);background:#fff;border-top:3px solid #a9864f;padding:44px 32px 34px;text-align:center;box-shadow:0 40px 90px -30px rgba(0,0,0,.6);animation:gin .8s cubic-bezier(.2,.8,.2,1) both}" +
    ".gate-box.wide{width:min(760px,100%);padding:40px 32px 36px}" +
    "@keyframes gin{from{opacity:0;transform:translateY(30px) scale(.97)}}" +
    ".gate-logo{width:270px;max-width:100%;height:auto;margin:0 auto 22px;display:block}" +
    ".gate small{display:block;font:600 .7rem 'IBM Plex Sans',system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#a9864f;margin-bottom:8px}" +
    ".gate h1{margin:0 0 8px;font-family:'Source Serif 4',Georgia,serif;font-weight:600;font-size:1.7rem;color:#0a1b33;letter-spacing:-.01em;line-height:1.15}" +
    ".gate .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}" +
    ".gate p{margin:0 0 26px;color:#4a5568;font-size:.95rem;line-height:1.5}" +
    ".gate-pins{display:flex;justify-content:center;gap:12px}" +
    ".gate-pins input{width:58px;height:66px;border-radius:0;border:1px solid #cfd5de;background:#f4f5f7;text-align:center;font:500 1.6rem 'IBM Plex Sans',system-ui,sans-serif;color:#0a1b33;outline:none;transition:border-color .25s,box-shadow .25s,background .25s,transform .25s;-webkit-text-security:disc}" +
    ".gate-pins input:focus{border-color:#0a1b33;background:#fff;box-shadow:0 0 0 4px rgba(169,134,79,.25);transform:translateY(-2px)}" +
    ".gate.err .gate-pins input{border-color:#c0392b;background:#fdf0ee}" +
    ".gate.err .gate-pins{animation:gshake .4s}" +
    "@keyframes gshake{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}" +
    ".gate-msg{min-height:22px;margin-top:14px;font-size:.88rem;font-weight:600;color:#c0392b}" +
    ".gate.ok .gate-pins input{border-color:#a9864f;background:#f7f2e9}" +
    /* избор на вариант */
    ".gate-opts{display:grid;grid-template-columns:1fr 1fr;gap:18px;text-align:left}" +
    ".gate-opt{display:block;padding:0;border:1px solid #d9dee6;background:#fff;cursor:pointer;font:inherit;color:inherit;text-align:left;transition:border-color .2s,box-shadow .2s,transform .2s}" +
    ".gate-opt:hover,.gate-opt:focus-visible{border-color:#0a1b33;box-shadow:0 18px 36px -22px rgba(10,27,51,.55);transform:translateY(-3px);outline:none}" +
    ".gate-opt.is-current{border-color:#a9864f;box-shadow:0 0 0 2px #a9864f}" +
    ".gate-thumb{position:relative;display:block;height:150px;overflow:hidden}" +
    ".gate-thumb i{position:absolute;display:block}" +
    ".gate-opt b{display:block;margin:16px 18px 4px;font:600 1.1rem 'Source Serif 4',Georgia,serif;color:#0a1b33}" +
    ".gate-opt span.d{display:block;margin:0 18px 18px;font-size:.86rem;line-height:1.45;color:#4a5568}" +
    ".t-corp{background:#0a1b33}" +
    ".t-corp .a{left:18px;top:26px;width:34px;height:2px;background:#c9ab78}" +
    ".t-corp .b{left:18px;top:42px;width:62%;height:12px;background:#fff}" +
    ".t-corp .c{left:18px;top:62px;width:44%;height:12px;background:#fff}" +
    ".t-corp .d2{left:18px;top:92px;width:74px;height:22px;background:#a9864f}" +
    ".t-corp .e{left:100px;top:92px;width:74px;height:22px;border:1px solid rgba(255,255,255,.5)}" +
    ".t-corp .f{left:0;right:0;bottom:0;height:16px;background:rgba(255,255,255,.1);border-top:1px solid rgba(255,255,255,.2)}" +
    ".t-cas{background:#fbf7f0}" +
    ".t-cas .a{left:18px;top:22px;width:70px;height:14px;border-radius:99px;background:#ffe9e2}" +
    ".t-cas .b{left:18px;top:46px;width:48%;height:13px;border-radius:6px;background:#23264a}" +
    ".t-cas .c{left:18px;top:66px;width:36%;height:13px;border-radius:6px;background:#23264a}" +
    ".t-cas .d2{left:18px;top:96px;width:78px;height:24px;border-radius:99px;background:#ff7a59}" +
    ".t-cas .e{right:-10px;top:-14px;width:84px;height:84px;border-radius:50%;background:#ffd166}" +
    ".t-cas .f{right:20px;top:30px;width:30%;height:96px;border-radius:50px 14px 14px 14px;background:#4352a0}" +
    "@media(max-width:600px){.gate-opts{grid-template-columns:1fr}.gate-thumb{height:120px}}" +
    /* бутон за смяна на варианта */
    ".variant-switch{position:fixed;left:16px;bottom:16px;z-index:900;display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 16px;border:0;border-radius:99px;background:rgba(10,27,51,.92);color:#fff;font:600 12.5px 'IBM Plex Sans',system-ui,sans-serif;letter-spacing:.02em;cursor:pointer;box-shadow:0 10px 26px -12px rgba(0,0,0,.6)}" +
    ".variant-switch:hover{background:#0a1b33}" +
    ".variant-switch em{font-style:normal;opacity:.65}" +
    ".footer-bottom{padding-bottom:70px!important}";
  document.head.appendChild(st);

  var LOGO = '<img class="gate-logo" src="assets/img/logo.webp" alt="Транс Консулт">';
  var NAMES = { corporate: "Корпоративен", casual: "Свободен" };

  /* ---------- Екран: избор на вариант ---------- */
  function chooserHTML() {
    function opt(id, thumb, title, desc) {
      return (
        '<button type="button" class="gate-opt' + (variant === id ? " is-current" : "") + '" data-variant="' + id + '">' +
        '<span class="gate-thumb ' + thumb + '"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d2"></i><i class="e"></i><i class="f"></i></span>' +
        "<b>" + title + "</b>" +
        '<span class="d">' + desc + "</span>" +
        "</button>"
      );
    }
    return (
      '<div class="gate-box wide">' +
      LOGO +
      "<small>Два варианта на сайта</small>" +
      '<h1 id="gate-title">Изберете визия</h1>' +
      "<p>Съдържанието е едно и също. Разликата е в тона и оформлението.</p>" +
      '<div class="gate-opts">' +
      opt("corporate", "t-corp", "Корпоративен", "Официален и строг: тъмносиньо, серифни заглавия, прави ъгли.") +
      opt("casual", "t-cas", "Свободен", "По-топъл и разговорен: светли цветове, заоблени форми, по-кратки текстове.") +
      "</div>" +
      "</div>"
    );
  }

  function choose(v) {
    var changed = (v === "casual") !== root.classList.contains("v-casual");
    set(VKEY, v);
    if (changed) { location.reload(); return; }
    variant = v;
    closeGate();
    addSwitch();
  }

  function bindChooser(g) {
    [].forEach.call(g.querySelectorAll(".gate-opt"), function (b) {
      b.addEventListener("click", function () { choose(b.getAttribute("data-variant")); });
    });
    var first = g.querySelector(".gate-opt.is-current") || g.querySelector(".gate-opt");
    if (first) first.focus();
  }

  var gate = null;
  function openGate(html) {
    root.classList.add("locked");
    if (!gate) {
      gate = document.createElement("div");
      gate.className = "gate";
      gate.setAttribute("role", "dialog");
      gate.setAttribute("aria-modal", "true");
      gate.setAttribute("aria-labelledby", "gate-title");
      document.body.appendChild(gate);
    }
    gate.className = "gate";
    gate.innerHTML = html;
    return gate;
  }
  function closeGate() {
    if (!gate) return;
    var g = gate;
    gate = null;
    root.classList.remove("locked");
    g.classList.add("out");
    setTimeout(function () { g.remove(); }, 700);
  }
  function showChooser() { bindChooser(openGate(chooserHTML())); }

  /* ---------- Бутон за смяна ---------- */
  function addSwitch() {
    var b = document.querySelector(".variant-switch");
    if (!b) {
      b = document.createElement("button");
      b.type = "button";
      b.className = "variant-switch";
      b.addEventListener("click", showChooser);
      document.body.appendChild(b);
    }
    b.innerHTML = "<em>Вариант:</em> " + NAMES[variant || "corporate"] + " · смени";
  }

  /* ---------- Екран: код за достъп ---------- */
  function showPin() {
    var g = openGate(
      '<form class="gate-box" autocomplete="off">' +
      LOGO +
      "<small>Преглед · достъп с код</small>" +
      '<h1 id="gate-title" class="sr">Транс Консулт</h1>' +
      "<p>Сайтът е в процес на разработка.<br>Въведете код за достъп.</p>" +
      '<div class="gate-pins">' +
      [0, 1, 2, 3].map(function (i) {
        return '<input inputmode="numeric" pattern="[0-9]*" aria-label="Цифра ' + (i + 1) + '">';
      }).join("") +
      "</div>" +
      '<div class="gate-msg" aria-live="polite"></div>' +
      "</form>"
    );

    var ins = [].slice.call(g.querySelectorAll("input"));
    var msg = g.querySelector(".gate-msg");
    ins[0].focus();

    function check() {
      var v = ins.map(function (i) { return i.value; }).join("");
      if (v.length < 4) return;
      if (v === PIN) {
        g.classList.add("ok");
        set(KEY, "1");
        setTimeout(showChooser, 300);
      } else {
        g.classList.remove("err"); void g.offsetWidth; g.classList.add("err");
        msg.textContent = "Грешен код. Опитайте отново.";
        setTimeout(function () { ins.forEach(function (i) { i.value = ""; }); ins[0].focus(); }, 400);
      }
    }

    ins.forEach(function (inp, i) {
      inp.addEventListener("input", function () {
        g.classList.remove("err");
        msg.textContent = "";
        var d = inp.value.replace(/\D/g, "");
        if (d.length > 1) {
          d.split("").slice(0, 4 - i).forEach(function (c, k) { ins[i + k].value = c; });
          ins[Math.min(i + d.length, 3)].focus();
        } else {
          inp.value = d;
          if (d && i < 3) ins[i + 1].focus();
        }
        check();
      });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !inp.value && i > 0) { ins[i - 1].value = ""; ins[i - 1].focus(); e.preventDefault(); }
        if (e.key === "ArrowLeft" && i > 0) ins[i - 1].focus();
        if (e.key === "ArrowRight" && i < 3) ins[i + 1].focus();
      });
      inp.addEventListener("paste", function (e) {
        var t = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 4);
        if (!t) return;
        e.preventDefault();
        t.split("").forEach(function (c, k) { if (ins[k]) ins[k].value = c; });
        ins[Math.min(t.length, 3)].focus();
        check();
      });
    });
    g.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); check(); });
  }

  /* ---------- Старт ---------- */
  if (unlocked && variant) { ready(addSwitch); return; }
  root.classList.add("locked");
  ready(unlocked ? showChooser : showPin);
})();
