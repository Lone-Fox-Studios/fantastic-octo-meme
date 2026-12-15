const translations = {
	en: {
		// Navigation
		nav_home: "Home",
		nav_projects: "Projects",
		nav_about: "About Me",

		// Portfolio Page
		item1_title: "Spiral",
		item1_date: "October 2025",
		item1_desc: "Our first filing assignment, learning to mark and equally file down a spiral in brass.",
		item2_title:"Filing to fit",
		item2_date: "October 2025",
		item2_desc: "A small puzzle in which two different pieces of metal get filed till precise measurements and end up clamped in a piece of brass",
		item3_title: "Puzzle",
		item3_date: "November 2025",
		item3_desc: "Our first personal design made up of 7 lose pieces. I challenged myself by also making these puzzle pieces clamped in the brass.",
		item4_title: "Rivet Ring",
		item4_date: "December 2025",
		item4_desc: "Alpacca and plexiglass made design, assembled together with rivets.",
		item5_title: "Link bracelet",
		item5_date: "March 2026",
		item5_desc: "Our first assignment transforming and soldering silver wire. our own design with round and oval shapes, and a first stone setting with a cabochon-cut stone in a smooth bezel setting.",
		item6_title: "Brooch",
		item6_date: "March - April 2026",
		item6_desc: "A brooch fully made of silver, made with use of filing exact curves for soldering, and our first time polishing with a machine.",
		item7_title: "Box lock",
		item7_date: "May 2026",
		item7_desc: "A straight-angled box lock made with use of precise filing and conservative soldering.",
		item8_title: "Ring with square setting",
		item8_date: "May - June 2026",
		item8_desc: "A fitting ring with handmade setting for a carré cut stone",
		item9_title: "Silver necklace with stone",
		item9_date: "November 2025",
		item9_desc: "Silver square tube with zirconia.",
		item10_title: "Ring holder necklace",
		item10_date: "April 2026",
		item10_desc: "Silver necklace made of cast silver bar. A ring can be put on the shape without taking the necklace off.",
		item11_title: "Link necklace",
		item11_date: "November - December 2026",
		item11_desc: "Silver necklace, made up of 18 identical links, with a fitting clasp in the same shape.",
		item12_title: "Rugged ring",
		item12_date: "November 2026",
		item12_desc: "Silver ring made of a rolled out cast silver bar, no extra solderings to keep the rugged look, with 22 garnets of different sizes.",

		// Home Page
		home_heading: "Goldsmithing",
		home_intro: "Jewellery and product design",
		home_heading2: "Recent Works",

		//Carosel
		work_01: "Link bracelet",
		work_02: "Brooch",
		work_03: "Rivet Ring",
		work_04: "Puzzle",
		work_05: "Ring",


		// About Page 
		about_heading: "About Me",
		about_bio: "I am a designer based in Rotterdam..."

	},

	nl: {
		// Navigation
		nav_home: "Home",
		nav_projects: "Projecten",
		nav_about: "Over Mij",

		// Portfolio Page
		item1_title: "Wokkel",
		item1_date: "Oktober 2025",
		item1_desc: "Onze eerste vijl-opdracht, het leren optekenen en gelijk vijlen van een wokkel van messing.",
		item2_title: "Passend vijlen",
		item2_date: "Oktober 2025",
		item2_desc: "Een kleine puzzel waarin twee verschillende stukjes metaal door precies te vijlen klemmend in een stuk messing blijven zitten.",
		item3_title: "Puzzel",
		item3_date: "November 2025",
		item3_desc: "Ons eerste eigen design bestaande uit 7 losse elementen. Hierbij heb ik mijzelf uitgedaagd door ook hier de puzzel klemmend te maken.",
		item4_title: "Klinkring",
		item4_date: "December 2025",
		item4_desc: "Een uit alpaca en plexiglas gemaakt design, aan elkaar gemonteerd met klinknagels.",
		item5_title: "Schakelarmband",
		item5_date: "Maart 2026",
		item5_desc: "Onze eerste opdracht met het vervormen en solderen van draad. Een eigen design ontwerpen met ronde en ovalen vormen, en een eerste zetting van een cabochon-geslepen steen in een gladomzetting.",
		item6_title: "Strippenbroche",
		item6_date: "Maart - April 2026",
		item6_desc: "Een broche van zilver, gemaakt met het gebruik van vijlen van exacte rondingen voor het solderen, en onze eerste keer polijsten met machine.",
		item7_title: "Bakslot",
		item7_date: "Mei 2026 ",
		item7_desc: "Een haaks bakslot gemaakt met behulp van precies vijlen en zuinig solderen.",
		item8_title: "Ring met vierkante zetkast",
		item8_date: "Mei - Juni 2026",
		item8_desc: "Een passende ring met handgemaakte zetkast voor een carré geslepen steen",
		item9_title: "Zilvere ketting met steen",
		item9_date: "November 2025",
		item9_desc: "Zilveren vierkante buis met zirkonia",
		item10_title: "Ring houder ketting",
		item10_date: "April 2026",
		item10_desc: "Zilveren ketting gemaakt van getrokken gietstaaf. Hier kan een ring aan gehangen worden zonder de ketting af te hoeven doen.",
		item11_title: "Schakel collier",
		item11_date: "November - December 2026",
		item11_desc: "Zilveren collier, bestaande uit 18 identieke schakels met een passende sluiting in dezelfde vorm.",
		item12_title: "Ruige ring",
		item12_date: "November 2026",
		item12_desc: "Zilveren ring gemaakt uit gewalste gietstaaf, zonder extra solderingen om een ruige look te houden, met 22 granaten van diverse maten.",

		// Home Page
		home_heading: "Goudsmeden",
		home_intro: "Sieraden en productontwerp",
		home_heading2:"Recente werken",

		//Carosel
		work_01: "Schakelarmband",
		work_02: "Strippenbroche",
		work_03: "Klinkring",
		work_04: "Puzzel",
		work_05: "Ring",

		// About Page
		about_heading: "Over Mij",
		about_bio: "Ik ben een ontwerper gevestigd in Rotterdam..."
	}
};

function getInitialLanguage() {
	// 1. Check URL
	const urlParams = new URLSearchParams(window.location.search);
	const urlLang = urlParams.get("lang");
	if (urlLang && translations[urlLang]) {
		return urlLang;
	}

	// 2. Fall back to localStorage
	try {
		const saved = localStorage.getItem("siteLang");
		if (saved && translations[saved]) {
			return saved;
		}
	} catch (e) {
		// Ignore storage restrictions on local file://
	}

	return "nl";
}


function updateInternalLinks(lang) {
	// Append ?lang=nl or ?lang=en to internal .html links
	document.querySelectorAll('a[href*=".html"]').forEach(function (link) {
		const rawHref = link.getAttribute("href");
		if (!rawHref || rawHref.startsWith("http")) return;

		const hashParts = rawHref.split("#");
		const baseHref = hashParts[0].split("?")[0];
		const hash = hashParts[1] ? "#" + hashParts[1] : "";

		link.setAttribute("href", baseHref + "?lang=" + lang + hash);
	});
}


function applyLanguage(lang) {
	localStorage.setItem("siteLang", lang);
	document.documentElement.lang = lang;

	// Swap text for all tagged elements on the current page
	document.querySelectorAll("[data-i18n]").forEach(function (el) {
		const key = el.getAttribute("data-i18n");
		if (translations[lang] && translations[lang][key]) {
			el.textContent = translations[lang][key];
		}
	});

	// Highlight the active button in the EN / NL switcher
	document.querySelectorAll(".lang-btn").forEach(function (btn) {
		btn.classList.toggle("active-lang", btn.getAttribute("data-lang") === lang);
	});
}

document.addEventListener("DOMContentLoaded", function () {
	const activeLang = getInitialLanguage();

	document.querySelectorAll(".lang-btn").forEach(function (btn) {
		btn.addEventListener("click", function (e) {
			e.preventDefault();
			const chosenLang = btn.getAttribute("data-lang");
			applyLanguage(chosenLang);
		});
	});

	applyLanguage(activeLang);
});