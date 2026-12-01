/* EDIT YOUR LINKS MANUALLY HERE.
   WhatsApp format: https://wa.me/94771234567
   Telegram format: https://t.me/YourChannel
   Use your real page filenames or full URLs. */
const PAGE_LINKS = {
  home: "index.html",
  contact: "contact.html",
  search: "search.html",
  whatsapp: "https://wa.me/94XXXXXXXXX",
  telegram: "https://t.me/YOUR_CHANNEL",
  pastPapers: "chemistry-past-papers.html",
  markingSchemes: "chemistry-marking-schemes.html",
  schoolPapers: "chemistry-school-papers.html",
  shortNotes: "chemistry-short-notes.html",
  otherResources: "chemistry-other-resources.html"
};

/* ADD ADVERTISEMENTS HERE. Put images in an images folder.
   Example: {title:"My advert", image:"images/ad1.jpg", link:"https://example.com"} */
const ADVERTISEMENTS = [
  // {title:"Advertisement 1", image:"images/ad1.jpg", link:"https://example.com"}
];

const LINKS = {
  brandHome:PAGE_LINKS.home, homeLink:PAGE_LINKS.home,
  footerHomeLink:PAGE_LINKS.home, contactLink:PAGE_LINKS.contact,
  footerContactLink:PAGE_LINKS.contact, whatsappButton:PAGE_LINKS.whatsapp,
  telegramButton:PAGE_LINKS.telegram, pastPapersLink:PAGE_LINKS.pastPapers,
  markingSchemesLink:PAGE_LINKS.markingSchemes, schoolPapersLink:PAGE_LINKS.schoolPapers,
  shortNotesLink:PAGE_LINKS.shortNotes, otherResourcesLink:PAGE_LINKS.otherResources
};
Object.entries(LINKS).forEach(([id,url])=>{const el=document.getElementById(id);if(el&&url)el.href=url;});

const adsGrid=document.getElementById("adsGrid");
if(adsGrid){
  if(!ADVERTISEMENTS.length){
    const note=document.createElement("div");note.className="empty";
    note.textContent='Add advert images and destination links in the ADVERTISEMENTS section of script.js.';
    adsGrid.appendChild(note);
  }else ADVERTISEMENTS.forEach(ad=>{
    const a=document.createElement("a");a.className="ad";a.href=ad.link||"#";
    if(/^https?:\/\//i.test(a.href)){a.target="_blank";a.rel="noopener noreferrer";}
    const img=document.createElement("img");img.src=ad.image;img.alt=ad.title||"Advertisement";img.loading="lazy";
    const label=document.createElement("span");label.textContent=ad.title||"Advertisement";
    a.append(img,label);adsGrid.appendChild(a);
  });
}

/* Language toggle: add translated text here if you want Sinhala support. */
const languageButton=document.getElementById("languageToggle");
if(languageButton)languageButton.addEventListener("click",()=>alert("Sinhala translations can be added to this page in script.js."));

/* Search redirects to search.html?q=search-words.
   Your search page needs to read the q parameter. */
const form=document.getElementById("siteSearch");
if(form)form.addEventListener("submit",e=>{
  e.preventDefault();const q=document.getElementById("searchInput").value.trim();
  if(!q){document.getElementById("searchInput").focus();return;}
  if(!PAGE_LINKS.search||PAGE_LINKS.search==="#"){alert("Add your search page URL in PAGE_LINKS.");return;}
  location.href=PAGE_LINKS.search+"?q="+encodeURIComponent(q);
});
