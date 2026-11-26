/* ============ CONFIGURATION (à modifier facilement) ============ */
const CONFIG = {
  email: "deogratiasngimana@gmail.com",
  phone: "+25776155550",
  github: "https://github.com/Luckydeo",
  // Liens à ajouter plus tard : laissez "" pour masquer le lien.
  linkedin: "", x: "", facebook: "", telegram: "", instagram: "",
  // Formulaire : collez ici votre lien Formspree (https://formspree.io/f/xxxxxx). Sinon, mode email (mailto).
  formEndpoint: "https://formspree.io/f/myewvnpw"
};
 
/* ============ COMPÉTENCES : s = étudié, l = en cours, e = à explorer ============ */
const SKILLS = [
  { cat: "c_prog", items: [["C","s"],["C++","l"],["Java","s"],["Python","l"],["JavaScript","l"],["TypeScript","e"]] },
  { cat: "c_front", items: [["HTML5","s"],["CSS3","s"],["JavaScript","l"],["TypeScript","e"],["React.js","e"],["Responsive Design","l"]] },
  { cat: "c_back", items: [["Node.js","e"],["Express.js","e"],["Python","l"],["FastAPI","e"],["REST APIs","l"]] },
  { cat: "c_db", items: [["SQL","s"],["MySQL","s"],["PostgreSQL","l"],["MongoDB","e"]] },
  { cat: "c_mob", items: [["React Native","e"],["Expo","e"],["Mobile App Development","l"]] },
  { cat: "c_ai", items: [["Artificial Intelligence","e"],["Machine Learning","e"],["Cybersecurity Fundamentals","l"],["Web Security","l"],["Ethical Hacking (authorized learning)","e"]] },
  { cat: "c_tools", items: [["Git","s"],["GitHub","s"],["Visual Studio Code","s"],["Linux","l"],["Docker","e"]] }
];
 
/* ============ PROJETS : renseignez github / demo quand disponibles ============ */
const PROJECTS = [
  { id: "planova", name: "Planova", img: "assets/planova.svg", status: "prog", github: "", demo: "",
    tech: ["HTML", "CSS", "JavaScript"],
    cat: { en: "Productivity and Life Organization", fr: "Productivité et organisation de vie" },
    desc: { en: "Planova is a personal project focused on helping people organize their daily activities, manage their goals, monitor their progress, and improve their productivity.",
            fr: "Planova est un projet personnel visant à aider les gens à organiser leurs activités quotidiennes, gérer leurs objectifs, suivre leur progression et améliorer leur productivité." },
    obj: { en: ["Daily organization", "Goal management", "Budget management", "Personal productivity", "Progress tracking"],
           fr: ["Organisation quotidienne", "Gestion des objectifs", "Gestion du budget", "Productivité personnelle", "Suivi de la progression"] } },
  { id: "vendora", name: "VENDORA", img: "assets/vendora.svg", status: "prog", github: "", demo: "",
    tech: ["JavaScript", "SQL"],
    cat: { en: "Business Management and Artificial Intelligence", fr: "Gestion d'entreprise et intelligence artificielle" },
    desc: { en: "VENDORA is a technology project concept designed to help traders and organizations manage business information, monitor activities, analyze performance, and make better decisions using digital tools.",
            fr: "VENDORA est un concept de projet technologique conçu pour aider les commerçants et organisations à gérer leurs informations, suivre leurs activités, analyser leurs performances et mieux décider grâce aux outils numériques." },
    obj: { en: ["Financial tracking", "Sales management", "Inventory management", "Profit monitoring", "Business data analysis"],
           fr: ["Suivi financier", "Gestion des ventes", "Gestion des stocks", "Suivi des bénéfices", "Analyse des données commerciales"] } },
  { id: "devstore", name: "DevStore", img: "assets/devstore.svg", status: "prog", github: "", demo: "",
    tech: ["JavaScript", "Java"],
    cat: { en: "Learning and Software Development", fr: "Apprentissage et développement logiciel" },
    desc: { en: "DevStore is a personal learning project created to strengthen programming knowledge and gain practical experience in building software applications.",
            fr: "DevStore est un projet d'apprentissage personnel créé pour renforcer mes connaissances en programmation et acquérir de l'expérience pratique dans la création d'applications." },
    obj: { en: ["Strengthen programming skills", "Practice building applications"], fr: ["Renforcer mes compétences en programmation", "Pratiquer la création d'applications"] } }
];
 
/* ============ PARCOURS : done = terminé, cur = en cours, next = à explorer (cliquable) ============ */
const JOURNEY = [["j1","done"],["j2","cur"],["j3","cur"],["j4","next"],["j5","next"],["j6","next"],["j7","next"],["j8","next"]];
 
const INTERESTS = [
  { k: "full", ic: "🌐", tech: ["HTML", "CSS", "JavaScript", "SQL"] },
  { k: "mobile", ic: "📱", tech: ["React Native", "Expo"] },
  { k: "ai", ic: "🤖", tech: ["Python", "Machine Learning"] },
  { k: "sec", ic: "🛡️", tech: ["Web Security", "Linux", "Networks"] }
];
 
/* ============ TRADUCTIONS (EN / FR) ============ */
const I18N = {
fr: {
 skip:"Aller au contenu", aria_nav:"Navigation principale", aria_lang:"Changer de langue", aria_theme:"Changer le thème", aria_menu:"Ouvrir le menu", aria_close:"Fermer",
 nav_home:"Accueil", nav_about:"À propos", nav_skills:"Compétences", nav_projects:"Projets", nav_education:"Formation", nav_contact:"Contact",
 hero_hello:"Bonjour, je suis", hero_role:"Étudiant en Génie Informatique | Futur Software Engineer",
 hero_intro:"Je suis passionné par la création de solutions numériques grâce au développement logiciel, aux technologies mobiles, à l'intelligence artificielle et à la cybersécurité.",
 int_full:"Développement Full-Stack", int_mobile:"Développement Mobile", int_ai:"Intelligence Artificielle", int_sec:"Cybersécurité",
 btn_work:"Découvrir mes projets", btn_cv:"Télécharger mon CV", btn_connect:"Me contacter",
 about_title:"Qui suis-je",
 about_p1:"Je suis étudiant en Génie Informatique à l'Université du Burundi, passionné par la technologie, l'innovation et la résolution de problèmes.",
 about_p2:"Je développe continuellement mes connaissances techniques et mes capacités pratiques en ingénierie logicielle.",
 about_p3:"Mes principaux centres d'intérêt sont le développement full-stack, le développement mobile, l'intelligence artificielle et la cybersécurité.",
 about_p4:"J'aime explorer de nouvelles technologies, comprendre le fonctionnement des systèmes numériques et transformer des idées en solutions concrètes.",
 about_p5:"Mon ambition est de devenir un Software Engineer professionnel capable de concevoir et construire des solutions utiles aux défis réels, en particulier au Burundi et en Afrique.",
 philosophy:"« Toujours apprendre. Toujours construire. Toujours innover. »",
 i_name:"Nom", i_uni:"Université", i_field:"Filière", i_loc:"Localisation", i_goal:"Objectif", v_uni:"Université du Burundi", v_field:"Génie Informatique", v_goal:"Software Engineer",
 skills_title:"Compétences techniques", skills_sub:"Classées honnêtement selon mon niveau réel d'apprentissage.",
 st_s:"Étudié / Pratiqué", st_l:"En cours d'apprentissage", st_e:"À explorer",
 c_prog:"Programmation", c_front:"Développement Frontend", c_back:"Développement Backend", c_db:"Bases de données", c_mob:"Développement Mobile", c_ai:"IA et Cybersécurité", c_tools:"Outils et environnements",
 proj_title:"Mes projets", proj_sub:"Des projets personnels à différents stades de développement.",
 p_status:"État", s_prog:"En cours de développement", p_details:"Voir les détails", p_obj:"Objectifs", p_tech:"Technologies", p_gh:"Code GitHub", p_demo:"Démo en ligne", p_nolink:"Liens GitHub et démo bientôt disponibles.",
 edu_title:"Ma formation", edu_field:"Génie Informatique · Bujumbura, Burundi",
 edu_desc:"Actuellement en formation universitaire en Génie Informatique, je développe des bases solides en programmation, systèmes informatiques, algorithmique, bases de données et développement logiciel.",
 j_title:"Mon parcours pour devenir Software Engineer", j_sub:"Cliquez sur une étape pour changer son état.",
 j1:"Fondamentaux de la programmation", j2:"Développement web", j3:"Backend et bases de données", j4:"Développement d'applications full-stack", j5:"Développement mobile", j6:"Intelligence artificielle et Machine Learning", j7:"Cybersécurité", j8:"Ingénierie logicielle professionnelle",
 js_done:"Terminé", js_cur:"En cours", js_next:"À explorer",
 int_title:"Centres d'intérêt professionnels", more:"Explorer plus", less:"Réduire",
 d_full:"Intéressé par la création d'applications web complètes, combinant frontend, backend, bases de données et API.",
 d_mobile:"Passionné par le développement d'applications mobiles qui résolvent les problèmes du quotidien.",
 d_ai:"Intéressé par l'exploration des systèmes intelligents et des applications basées sur l'IA.",
 d_sec:"Motivé à comprendre la sécurité numérique et à apprendre à protéger les applications, systèmes et informations.",
 c_title:"Construisons ensemble quelque chose d'utile", c_intro:"Je suis toujours intéressé par les opportunités d'apprentissage, les discussions technologiques, la collaboration et les projets logiciels utiles.",
 l_email:"Email", l_phone:"Téléphone / WhatsApp", l_loc:"Localisation",
 f_name:"Nom complet", f_email:"Email", f_subject:"Sujet", f_msg:"Message", f_send:"Envoyer le message", f_sending:"Envoi en cours…",
 e_req:"Ce champ est obligatoire.", e_mail:"Adresse email invalide.", e_len:"Le message doit contenir au moins 10 caractères.",
 ok_api:"Message envoyé avec succès. Merci, je vous répondrai bientôt.", ok_mailto:"Votre application email va s'ouvrir avec le message prêt à envoyer. Cliquez sur Envoyer dans cette application.",
 err_send:"Échec de l'envoi. Réessayez ou écrivez-moi directement par email.", err_spam:"Envoi bloqué (protection anti-spam).",
 foot_role:"Étudiant en Génie Informatique | Futur Software Engineer", slogan:"Construire la technologie. Créer des solutions. Inspirer l'innovation.", rights:"Tous droits réservés."
},
en: {
 skip:"Skip to content", aria_nav:"Main navigation", aria_lang:"Change language", aria_theme:"Toggle theme", aria_menu:"Open menu", aria_close:"Close",
 nav_home:"Home", nav_about:"About", nav_skills:"Skills", nav_projects:"Projects", nav_education:"Education", nav_contact:"Contact",
 hero_hello:"Hello, I'm", hero_role:"Computer Engineering Student | Aspiring Software Engineer",
 hero_intro:"I'm passionate about building digital solutions through software development, mobile technologies, artificial intelligence, and cybersecurity.",
 int_full:"Full-Stack Development", int_mobile:"Mobile Development", int_ai:"Artificial Intelligence", int_sec:"Cybersecurity",
 btn_work:"Explore My Work", btn_cv:"Download My CV", btn_connect:"Let's Connect",
 about_title:"Who I Am",
 about_p1:"I am a Computer Engineering student at the University of Burundi, passionate about technology, innovation, and problem-solving.",
 about_p2:"I am continuously developing my technical knowledge and practical abilities in software engineering.",
 about_p3:"My main interests include full-stack development, mobile application development, artificial intelligence, and cybersecurity.",
 about_p4:"I enjoy exploring new technologies, understanding how digital systems work, and developing ideas into practical solutions.",
 about_p5:"My ambition is to become a professional Software Engineer capable of designing and building useful technological solutions that address real-world challenges, especially in Burundi and across Africa.",
 philosophy:"“Always Learning. Always Building. Always Innovating.”",
 i_name:"Name", i_uni:"University", i_field:"Field", i_loc:"Location", i_goal:"Career Goal", v_uni:"University of Burundi", v_field:"Computer Engineering", v_goal:"Software Engineer",
 skills_title:"Technical Skills", skills_sub:"Honestly organized according to my real learning progress.",
 st_s:"Studied / Practiced", st_l:"Currently Learning", st_e:"Interested in Exploring",
 c_prog:"Programming", c_front:"Frontend Development", c_back:"Backend Development", c_db:"Databases", c_mob:"Mobile Development", c_ai:"AI and Cybersecurity", c_tools:"Tools and Environments",
 proj_title:"My Projects", proj_sub:"Personal projects at different stages of development.",
 p_status:"Status", s_prog:"In development", p_details:"View Details", p_obj:"Objectives", p_tech:"Technologies", p_gh:"GitHub code", p_demo:"Live demo", p_nolink:"GitHub and demo links coming soon.",
 edu_title:"My Education", edu_field:"Computer Engineering · Bujumbura, Burundi",
 edu_desc:"Currently pursuing university studies in Computer Engineering, developing foundational knowledge in programming, computer systems, algorithms, databases, and software development.",
 j_title:"My Journey to Becoming a Software Engineer", j_sub:"Click a step to change its status.",
 j1:"Programming Fundamentals", j2:"Web Development", j3:"Backend Development and Databases", j4:"Full-Stack Application Development", j5:"Mobile Application Development", j6:"Artificial Intelligence and Machine Learning", j7:"Cybersecurity", j8:"Professional Software Engineering",
 js_done:"Completed", js_cur:"In progress", js_next:"To explore",
 int_title:"Professional Interests", more:"Explore More", less:"Show less",
 d_full:"Interested in building complete web applications, combining frontend, backend, databases, and APIs.",
 d_mobile:"Passionate about developing mobile applications that solve everyday problems.",
 d_ai:"Interested in exploring intelligent systems and AI-powered applications.",
 d_sec:"Motivated to understand digital security and learn how to protect applications, systems, and information.",
 c_title:"Let's Build Something Meaningful Together", c_intro:"I'm always interested in learning opportunities, technology discussions, collaboration, and meaningful software projects.",
 l_email:"Email", l_phone:"Phone / WhatsApp", l_loc:"Location",
 f_name:"Full Name", f_email:"Email", f_subject:"Subject", f_msg:"Message", f_send:"Send Message", f_sending:"Sending…",
 e_req:"This field is required.", e_mail:"Invalid email address.", e_len:"The message must be at least 10 characters.",
 ok_api:"Message sent successfully. Thank you, I will reply soon.", ok_mailto:"Your email app will open with the message ready. Click Send in that app to deliver it.",
 err_send:"Sending failed. Please try again or email me directly.", err_spam:"Submission blocked (spam protection).",
 foot_role:"Computer Engineering Student | Aspiring Software Engineer", slogan:"Building Technology. Creating Solutions. Inspiring Innovation.", rights:"All rights reserved."
}};
 
/* ============ LOGIQUE ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = localStorage.getItem("lang") || (navigator.language.startsWith("en") ? "en" : "fr");
const t = k => (I18N[lang][k] ?? k);
const pick = o => o[lang];
const store = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
let journeyState = (() => { try { return JSON.parse(localStorage.getItem("journey")) || JOURNEY.map(j => j[1]); } catch (e) { return JOURNEY.map(j => j[1]); } })();
let openProject = null;
 
function renderSkills() {
  $("#skillGrid").innerHTML = SKILLS.map(g => `<div class="card reveal in"><h3>${t(g.cat)}</h3><div class="sk">${
    g.items.map(([n, s]) => `<span class="${s}" title="${t("st_" + s)}">${n}</span>`).join("")}</div></div>`).join("");
}
function renderProjects() {
  $("#projGrid").innerHTML = PROJECTS.map(p => `<article class="card proj reveal in"><img src="${p.img}" alt="${p.name}" loading="lazy">
    <h3>${p.name}</h3><p class="muted">${pick(p.cat)}</p><span class="badge">${t("s_" + p.status)}</span>
    <p>${pick(p.desc)}</p><ul class="tags">${p.tech.map(x => `<li>${x}</li>`).join("")}</ul>
    <button class="btn" data-p="${p.id}">${t("p_details")}</button></article>`).join("");
  $$("[data-p]").forEach(b => b.onclick = () => showProject(b.dataset.p));
}
function renderJourney() {
  $("#journey").innerHTML = JOURNEY.map(([k], i) => `<li class="${journeyState[i]}" tabindex="0" role="button" data-i="${i}"><span>${t(k)}</span><small>${t("js_" + journeyState[i])}</small></li>`).join("");
  $$("#journey li").forEach(li => {
    const go = () => { const i = +li.dataset.i, o = ["next", "cur", "done"]; journeyState[i] = o[(o.indexOf(journeyState[i]) + 1) % 3]; store("journey", JSON.stringify(journeyState)); renderJourney(); };
    li.onclick = go; li.onkeydown = e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go());
  });
}
function renderInterests() {
  $("#intGrid").innerHTML = INTERESTS.map(x => `<div class="card int reveal in"><div class="ic" aria-hidden="true">${x.ic}</div><h3>${t("int_" + x.k)}</h3><p>${t("d_" + x.k)}</p>
    <ul class="tags more">${x.tech.map(y => `<li>${y}</li>`).join("")}</ul><button class="btn" aria-expanded="false">${t("more")}</button></div>`).join("");
  $$(".int .btn").forEach(b => b.onclick = () => { const c = b.closest(".int"); const o = c.classList.toggle("open"); b.setAttribute("aria-expanded", o); b.textContent = t(o ? "less" : "more"); });
}
function renderContacts() {
  $("#contactList").innerHTML = `<li><b>${t("l_email")}</b><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>
   <li><b>${t("l_phone")}</b><a href="https://wa.me/${CONFIG.phone.replace(/\D/g, "")}" target="_blank" rel="noopener">${CONFIG.phone}</a></li>
   <li><b>GitHub</b><a href="${CONFIG.github}" target="_blank" rel="noopener">${CONFIG.github.replace("https://", "")}</a></li>
   ${CONFIG.linkedin ? `<li><b>LinkedIn</b><a href="${CONFIG.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>` : ""}
   <li><b>${t("l_loc")}</b>Bujumbura, Burundi</li>`;
  const tg = CONFIG.telegram, links = [["GitHub", CONFIG.github], ["LinkedIn", CONFIG.linkedin], ["X", CONFIG.x], ["Facebook", CONFIG.facebook], ["Telegram", tg], ["Instagram", CONFIG.instagram], ["WhatsApp", "https://wa.me/" + CONFIG.phone.replace(/\D/g, "")], ["Email", "mailto:" + CONFIG.email]];
  $("#socials").innerHTML = links.filter(l => l[1]).map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join("");
}
function showProject(id) {
  const p = PROJECTS.find(x => x.id === id); openProject = id;
  $("#mImg").src = p.img; $("#mImg").alt = p.name; $("#mTitle").textContent = p.name; $("#mCat").textContent = pick(p.cat);
  $("#mStatus").textContent = t("s_" + p.status); $("#mDesc").textContent = pick(p.desc);
  $("#mObj").innerHTML = pick(p.obj).map(o => `<li>${o}</li>`).join("");
  $("#mTech").innerHTML = p.tech.map(x => `<li>${x}</li>`).join("");
  const links = [];
  if (p.github) links.push(`<a class="btn" href="${p.github}" target="_blank" rel="noopener">${t("p_gh")}</a>`);
  if (p.demo) links.push(`<a class="btn primary" href="${p.demo}" target="_blank" rel="noopener">${t("p_demo")}</a>`);
  $("#mLinks").innerHTML = links.join("") || `<p class="muted">${t("p_nolink")}</p>`;
  $("#modal").hidden = false; $("#mClose").focus();
}
function closeModal() { $("#modal").hidden = true; openProject = null; }
$("#mClose").onclick = closeModal;
$("#modal").onclick = e => e.target.id === "modal" && closeModal();
document.addEventListener("keydown", e => e.key === "Escape" && closeModal());
 
function applyLang() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $("#langBtn").textContent = lang === "fr" ? "EN" : "FR";
  document.title = lang === "fr" ? "Deogratias NSENGIMANA | Étudiant en Génie Informatique & futur Software Engineer" : "Deogratias NSENGIMANA | Computer Engineering Student & Aspiring Software Engineer";
  renderSkills(); renderProjects(); renderJourney(); renderInterests(); renderContacts();
  if (openProject) showProject(openProject);
  $("#status").textContent = ""; $$(".err").forEach(e => e.textContent = "");
}
$("#langBtn").onclick = () => { lang = lang === "fr" ? "en" : "fr"; store("lang", lang); applyLang(); };
$("#themeBtn").onclick = () => { const n = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = n; store("theme", n); };
$("#burger").onclick = () => { const o = $("#menu").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); };
$$("#menu a").forEach(a => a.onclick = () => $("#menu").classList.remove("open"));
$("#year").textContent = new Date().getFullYear();
 
/* Section active + animations d'apparition */
const secObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$("#menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => secObs.observe(s));
const revObs = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), revObs.unobserve(e.target))), { threshold: .12 });
$$(".reveal").forEach(r => revObs.observe(r));
 
/* Formulaire */
const formLoaded = Date.now();
$("#form").addEventListener("submit", async ev => {
  ev.preventDefault();
  const f = ev.target, d = Object.fromEntries(new FormData(f)), st = $("#status");
  const rules = { fn: d.name.trim() ? "" : "e_req", fe: !d.email.trim() ? "e_req" : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) ? "" : "e_mail",
    fs: d.subject.trim() ? "" : "e_req", fm: !d.message.trim() ? "e_req" : d.message.trim().length < 10 ? "e_len" : "" };
  let bad = false;
  for (const k in rules) { $("#e_" + k).textContent = rules[k] ? t(rules[k]) : ""; if (rules[k]) bad = true; }
  st.className = ""; st.textContent = "";
  if (bad) return;
  if (d.website || Date.now() - formLoaded < 3000) { st.className = "bad"; st.textContent = t("err_spam"); return; }
  const btn = $("#send"); btn.disabled = true; btn.textContent = t("f_sending");
  try {
    if (CONFIG.formEndpoint) {
      const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: d.name, email: d.email, subject: d.subject, message: d.message }) });
      if (!r.ok) throw new Error(r.status);
      st.className = "ok"; st.textContent = t("ok_api"); f.reset();
    } else {
      const body = `${d.message}\n\n— ${d.name} (${d.email})`;
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
      st.className = "ok"; st.textContent = t("ok_mailto");
    }
  } catch (e) { st.className = "bad"; st.textContent = t("err_send"); }
  btn.disabled = false; btn.textContent = t("f_send");
});
 
applyLang();
 
