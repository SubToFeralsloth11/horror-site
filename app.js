"use strict";
// Builds the page from data.js. Only one clip plays at a time, and nothing plays until it is tapped.
const make = (tag, props = {}, ...children) => {
	const node = Object.assign(document.createElement(tag), props);
	node.append(...children);
	return node;
};

const viewer = document.getElementById("viewer");
const openPicture = (item) => {
	viewer.querySelector("img").src = "img/" + item.image;
	viewer.querySelector("img").alt = item.title;
	viewer.querySelector("p").textContent = item.title;
	viewer.showModal();
};
viewer.addEventListener("click", (event) => { if (event.target.tagName !== "IMG") viewer.close(); });

const card = (item) => {
	let media;
	if (item.clip) {
		media = make("video", { controls: true, playsInline: true, preload: "none", poster: "img/" + item.poster, src: "clips/" + item.clip });
		media.setAttribute("aria-label", item.title);
		media.addEventListener("play", () => document.querySelectorAll("video").forEach((other) => other !== media && other.pause()));
	} else {
		media = make("img", { src: "img/" + item.image, alt: item.title, loading: "lazy", tabIndex: 0 });
		media.addEventListener("click", () => openPicture(item));
		media.addEventListener("keydown", (event) => { if (event.key === "Enter") openPicture(item); });
	}
	const figure = make("figure", { className: [item.wide && "wide", item.tall && "tall"].filter(Boolean).join(" ") });
	figure.append(media, make("figcaption", {}, make("h3", { textContent: item.title }), make("p", { textContent: item.text || "" })));
	return figure;
};

for (const part of SITE.sections) {
	document.getElementById("page").append(make("section", { id: part.id },
		make("h2", { textContent: part.title }), make("p", { textContent: part.text }),
		make("div", { className: "grid" }, ...part.items.map(card))));
}
document.getElementById("updated").textContent = "Updated " + SITE.updated;

const warning = document.getElementById("warning");
const seen = () => { try { return localStorage.getItem("warned") === "yes"; } catch { return false; } };
if (seen()) warning.hidden = true;
document.getElementById("enter").addEventListener("click", () => {
	warning.hidden = true;
	try { localStorage.setItem("warned", "yes"); } catch { /* Private browsing: it will ask again next time. */ }
});
