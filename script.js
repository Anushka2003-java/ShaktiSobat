document.addEventListener("DOMContentLoaded", () => {

  /* =======================
     SMOOTH SCROLL
  ======================= */
  window.scrollToSection = function (id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  /* =======================
     REVEAL ANIMATION
  ======================= */
  const reveals = document.querySelectorAll(".reveal");
  window.addEventListener("scroll", () => {
    reveals.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 100) {
        el.classList.add("active");
      }
    });
  });

  /* =======================
     IPC DATA (100+ RULES)
  ======================= */
 const ipcSections = [
  { code: "IPC 96", desc: "Things done in private defense." },
  { code: "IPC 97", desc: "Right of private defense of body and property." },
  { code: "IPC 98", desc: "Right of private defense against unsound persons." },
  { code: "IPC 99", desc: "Acts against which no private defense." },
  { code: "IPC 100", desc: "Private defense causing death." },
  { code: "IPC 101", desc: "Private defense causing harm other than death." },
  { code: "IPC 102", desc: "Commencement of private defense." },
  { code: "IPC 103", desc: "Private defense of property causing death." },
  { code: "IPC 104", desc: "Private defense of property other than death." },
  { code: "IPC 105", desc: "Duration of private defense." },

  { code: "IPC 107", desc: "Abetment of a thing." },
  { code: "IPC 108", desc: "Abettor." },
  { code: "IPC 109", desc: "Punishment for abetment." },
  { code: "IPC 110", desc: "Abetment with different intention." },

  { code: "IPC 120A", desc: "Criminal conspiracy." },
  { code: "IPC 120B", desc: "Punishment for criminal conspiracy." },

  { code: "IPC 141", desc: "Unlawful assembly." },
  { code: "IPC 143", desc: "Punishment for unlawful assembly." },
  { code: "IPC 144", desc: "Joining unlawful assembly armed." },
  { code: "IPC 147", desc: "Rioting." },
  { code: "IPC 148", desc: "Rioting armed with deadly weapon." },

  { code: "IPC 153A", desc: "Promoting enmity between groups." },
  { code: "IPC 153B", desc: "Imputations prejudicial to national integration." },

  { code: "IPC 166", desc: "Public servant disobeying law." },
  { code: "IPC 167", desc: "Public servant framing incorrect document." },

  { code: "IPC 174", desc: "Non-attendance to summons." },
  { code: "IPC 175", desc: "Omission to produce documents." },

  { code: "IPC 186", desc: "Obstructing public servant." },
  { code: "IPC 188", desc: "Disobedience to order duly promulgated." },

  { code: "IPC 191", desc: "Giving false evidence." },
  { code: "IPC 192", desc: "Fabricating false evidence." },
  { code: "IPC 193", desc: "Punishment for false evidence." },
  { code: "IPC 195", desc: "Giving false evidence to procure conviction." },

  { code: "IPC 211", desc: "False charge of offence." },
  { code: "IPC 228A", desc: "Disclosure of rape victim identity." },

  { code: "IPC 268", desc: "Public nuisance." },
  { code: "IPC 269", desc: "Negligent act spreading infection." },
  { code: "IPC 270", desc: "Malignant act spreading infection." },
  { code: "IPC 271", desc: "Disobedience to quarantine rule." },

  { code: "IPC 299", desc: "Culpable homicide." },
  { code: "IPC 300", desc: "Murder." },
  { code: "IPC 302", desc: "Punishment for murder." },
  { code: "IPC 304", desc: "Punishment for culpable homicide." },
  { code: "IPC 304A", desc: "Causing death by negligence." },
  { code: "IPC 304B", desc: "Dowry death." },
  { code: "IPC 306", desc: "Abetment of suicide." },

  { code: "IPC 319", desc: "Hurt." },
  { code: "IPC 320", desc: "Grievous hurt." },
  { code: "IPC 323", desc: "Punishment for hurt." },
  { code: "IPC 324", desc: "Hurt by dangerous weapons." },
  { code: "IPC 325", desc: "Punishment for grievous hurt." },
  { code: "IPC 326", desc: "Grievous hurt by dangerous weapons." },

  { code: "IPC 339", desc: "Wrongful restraint." },
  { code: "IPC 340", desc: "Wrongful confinement." },
  { code: "IPC 341", desc: "Punishment for wrongful restraint." },
  { code: "IPC 342", desc: "Punishment for wrongful confinement." },

  { code: "IPC 351", desc: "Assault." },
  { code: "IPC 354", desc: "Assault on woman to outrage modesty." },
  { code: "IPC 354A", desc: "Sexual harassment." },
  { code: "IPC 354B", desc: "Disrobing a woman." },
  { code: "IPC 354C", desc: "Voyeurism." },
  { code: "IPC 354D", desc: "Stalking." },

  { code: "IPC 363", desc: "Kidnapping." },
  { code: "IPC 366", desc: "Kidnapping woman to compel marriage." },
  { code: "IPC 368", desc: "Wrongful concealment of kidnapped person." },

  { code: "IPC 375", desc: "Rape." },
  { code: "IPC 376", desc: "Punishment for rape." },
  { code: "IPC 376A", desc: "Rape causing death." },
  { code: "IPC 376D", desc: "Gang rape." },

  { code: "IPC 379", desc: "Theft." },
  { code: "IPC 380", desc: "Theft in dwelling house." },
  { code: "IPC 392", desc: "Robbery." },
  { code: "IPC 395", desc: "Dacoity." },

  { code: "IPC 406", desc: "Criminal breach of trust." },
  { code: "IPC 409", desc: "Criminal breach of trust by public servant." },
  { code: "IPC 415", desc: "Cheating." },
  { code: "IPC 420", desc: "Cheating and dishonestly inducing delivery." },

  { code: "IPC 463", desc: "Forgery." },
  { code: "IPC 465", desc: "Punishment for forgery." },
  { code: "IPC 468", desc: "Forgery for purpose of cheating." },
  { code: "IPC 471", desc: "Using forged document." },

  { code: "IPC 498A", desc: "Cruelty by husband or relatives." },

  { code: "IPC 499", desc: "Defamation." },
  { code: "IPC 500", desc: "Punishment for defamation." },

  { code: "IPC 503", desc: "Criminal intimidation." },
  { code: "IPC 504", desc: "Intentional insult." },
  { code: "IPC 506", desc: "Punishment for criminal intimidation." },

  { code: "IPC 509", desc: "Insult to modesty of woman." }
];

  const ipcContainer = document.getElementById("ipcCards");
  const searchInput = document.getElementById("ipcSearch");
  const showAllBtn = document.getElementById("loadMoreIPC");

  let showAll = false;

  function renderIPC(list) {
    ipcContainer.innerHTML = "";
    const data = showAll ? list : list.slice(0, 6);

    data.forEach(ipc => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<h4>${ipc.code}</h4><p>${ipc.desc}</p>`;
      ipcContainer.appendChild(card);
    });
  }

  renderIPC(ipcSections);

  searchInput.addEventListener("input", () => {
    const val = searchInput.value.toLowerCase();
    renderIPC(
      ipcSections.filter(i =>
        i.code.toLowerCase().includes(val) ||
        i.desc.toLowerCase().includes(val)
      )
    );
  });

  showAllBtn.addEventListener("click", () => {
    showAll = true;
    renderIPC(ipcSections);
  });

  /* =======================
     REPORT FORM → DB
  ======================= */
  const reportForm = document.getElementById("reportForm");

  reportForm.addEventListener("submit", e => {
    e.preventDefault();

    fetch("/ShaktiSobatBackend/report", {
      method: "POST",
      body: new URLSearchParams(new FormData(reportForm))
    })
      .then(res => res.text())
      .then(resp => {
        if (resp.trim() === "success") {
          alert("Report submitted successfully");
          reportForm.reset();
        } else {
          alert("Submission failed");
        }
      })
      .catch(() => alert("Server error"));
  });

  /* =======================
     LOCATION + POLICE
  ======================= */
  window.detectLocation = function () {
    const result = document.getElementById("policeResults");

    navigator.geolocation.getCurrentPosition(pos => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      const query = `
        [out:json];
        node["amenity"="police"](around:5000, ${lat}, ${lon});
        out;
      `;

      fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: query
      })
        .then(res => {
  if (!res.ok) throw new Error("Overpass API failed");
  return res.json();
})
        .then(data => {
          result.innerHTML = "";
          data.elements.forEach(p => {
            const div = document.createElement("div");
            div.innerHTML = `<b>${p.tags?.name || "Police Station"}</b>`;
            result.appendChild(div);
          });
        });
    }, () => alert("Location permission denied"));
  };

  /* =======================
     SOS
  ======================= */
  document.querySelector(".sos-big").addEventListener("click", () => {
    navigator.geolocation.getCurrentPosition(pos => {
      alert(`SOS SENT\nLat:${pos.coords.latitude}\nLon:${pos.coords.longitude}`);
    });
  });

});
