/*
  PAPER HUB - CHEMISTRY PAST PAPERS
  EDIT THIS FILE TO ADD PAPERS AND CHANGE ALL LINKS.

  To add another paper, copy one object inside PAPERS and paste it
  before the closing ]; Then change its title, year, viewLink and downloadLink.
*/

const PAGE_LINKS = {
  home: "../index.html",                 // Change to your homepage link
  contact: "../contact.html",            // Change to your Contact Us page
  whatsapp: "https://wa.me/94770000000", // Replace with your WhatsApp number
  telegram: "https://t.me/YourChannel"   // Replace with your Telegram channel
};

/*
  Add or remove paper objects below.
  viewLink = link opened by the VIEW button
  downloadLink = link opened by the DOWNLOAD button
  Use a Google Drive share link, PDF URL, or another public file link.
*/
const PAPERS = [
  { title: "2026 AL CHEMISTRY FULL PAPER", year: "2026", subject: "Chemistry", viewLink: "https://drive.google.com/file/d/1aAjOrpXuheXldhCeo2303JV_EkGugEjq/view?usp=drivesdk", downloadLink: "https://drive.google.com/file/d/1aAjOrpXuheXldhCeo2303JV_EkGugEjq/view?usp=drivesdk" },
  { title: "2026 AL CHEMISTRY ESSAY PART B", year: "2026", subject: "Chemistry", viewLink: "https://winter-frog-1fef.smartclassroom-lk-com.workers.dev", downloadLink: "https://winter-frog-1fef.smartclassroom-lk-com.workers.dev" },
  { title: "2025 AL CHEMISTRY FULL PAPER | WITH MARKING", year: "2025", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2025 AL CHEMISTRY FULL PAPER", year: "2025", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2025 AL CHEMISTRY ESSAY PAPER", year: "2025", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2024 AL CHEMISTRY FULL PAPER", year: "2024", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2024 AL CHEMISTRY PAPER | WITH MARKING", year: "2024", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2023 AL CHEMISTRY FULL PAPER", year: "2023", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2023 AL CHEMISTRY ESSAY PAPER", year: "2023", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2022 AL CHEMISTRY FULL PAPER", year: "2022", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2022 AL CHEMISTRY PAPER | WITH MARKING", year: "2022", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2021 AL CHEMISTRY FULL PAPER", year: "2021", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2020 AL CHEMISTRY FULL PAPER", year: "2020", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2019 AL CHEMISTRY FULL PAPER", year: "2019", subject: "Chemistry", viewLink: "#", downloadLink: "#" },
  { title: "2018 AL CHEMISTRY FULL PAPER", year: "2018", subject: "Chemistry", viewLink: "#", downloadLink: "#" }
];

/* Add advertisement cards here. Use an empty array [] to show no ads. */
const ADVERTISEMENTS = [
  { title: "Your Advertisement Here", description: "Contact us to advertise on Paper Hub.", link: "../contact.html" }
];

const papersList = document.getElementById("papersList");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

function makePaperCard(paper) {
  const card = document.createElement("article");
  card.className = "paper-card";

  const title = document.createElement("h2");
  title.className = "paper-title";
  title.textContent = "📑 " + paper.title;

  const meta = document.createElement("div");
  meta.className = "paper-meta";

  const year = document.createElement("span");
  year.className = "meta-pill year";
  year.textContent = "▦  " + paper.year;

  const subject = document.createElement("span");
  subject.className = "meta-pill";
  subject.textContent = "▣  " + paper.subject;

  meta.append(year, subject);

  const actions = document.createElement("div");
  actions.className = "paper-actions";

  const view = document.createElement("a");
  view.className = "paper-action view-action";
  view.href = paper.viewLink || "#";
  view.target = "_blank";
  view.rel = "noopener";
  view.innerHTML = "◉ <span>View</span>";

  const download = document.createElement("a");
  download.className = "paper-action download-action";
  download.href = paper.downloadLink || "#";
  download.target = "_blank";
  download.rel = "noopener";
  download.innerHTML = "⤓ <span>Download</span>";

  actions.append(view, download);
  card.append(title, meta, actions);
  return card;
}

function renderPapers(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = PAPERS.filter(paper =>
    [paper.title, paper.year, paper.subject].join(" ").toLowerCase().includes(normalizedQuery)
  );

  papersList.replaceChildren();
  filtered.forEach(paper => papersList.appendChild(makePaperCard(paper)));

  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "paper" : "papers"}`;
  noResults.hidden = filtered.length !== 0;
}

function renderAds() {
  const adsGrid = document.getElementById("adsGrid");
  adsGrid.replaceChildren();

  ADVERTISEMENTS.forEach(ad => {
    const link = document.createElement("a");
    link.className = "ad-card";
    link.href = ad.link || "#";
    link.textContent = ad.title;

    const description = document.createElement("small");
    description.textContent = ad.description || "";
    link.appendChild(description);
    adsGrid.appendChild(link);
  });
}

function setLink(id, url) {
  const element = document.getElementById(id);
  if (element && url) element.href = url;
}

setLink("brandHome", PAGE_LINKS.home);
setLink("backLink", PAGE_LINKS.home);
setLink("homeButton", PAGE_LINKS.home);
setLink("footerHomeLink", PAGE_LINKS.home);
setLink("footerContactLink", PAGE_LINKS.contact);
setLink("whatsappButton", PAGE_LINKS.whatsapp);
setLink("telegramButton", PAGE_LINKS.telegram);

searchInput.addEventListener("input", event => renderPapers(event.target.value));
document.getElementById("clearSearch").addEventListener("click", () => {
  searchInput.value = "";
  renderPapers();
  searchInput.focus();
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

renderPapers();
renderAds();
