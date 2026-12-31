// Everything on the page. A clip needs `clip` and `poster`; a picture needs `image`.
const SITE = {
	updated: "31 December 2026",
	sections: [
		{ id: "monsters", title: "Monsters", text: "Five are planned. Two exist so far. You can't hurt any of them.", items: [
			{ title: "The Papered Man", text: "He lives inside the wallpaper and can only reach you from it. A wet stain goes wherever he goes.", image: "papered-man-hunting.jpg" },
			{ title: "The Housekeeper", text: "2.4 metres tall, so she has to fold herself to get through a door.", image: "housekeeper-crawl.jpg" },
			{ title: "His mouth", text: "The paper tears where he opens it.", image: "papered-man-mouth.jpg" },
			{ title: "Her face", text: "A wet sheet, pulled tight over something. It sucks in when she breathes.", image: "housekeeper-face.jpg" },
		] },
		{ id: "deaths", title: "Being caught", text: "Seen through your own eyes. Turn the sound on.", items: [
			{ title: "Killed by the Papered Man", text: "He gets hold of your head first.", clip: "papered-man-death.mp4", poster: "papered-man-death.jpg", wide: true },
			{ title: "Gathered up by the Housekeeper", text: "In the first chapters she doesn't kill you. She puts you back where you started.", clip: "housekeeper.mp4", poster: "housekeeper.jpg", wide: true },
		] },
		{ id: "gameplay", title: "Gameplay", text: "You have no weapons. You knock on walls and listen to what knocks back.", items: [
			{ title: "Blood", text: "Every drop is simulated. It streaks by the angle it lands at, runs down walls and pools on the floor.", image: "blood.jpg" },
		] },
		{ id: "places", title: "Places", text: "The prologue and Chapter 1.", items: [
			{ title: "Martin's kitchen, 1996", text: "Four framed forms, and a pale patch where a fifth one hung.", image: "kitchen.jpg" },
			{ title: "The wide halls", text: "", image: "wide-halls.jpg" },
			{ title: "The narrows", text: "The ceiling comes down and the walls come in.", image: "narrows.jpg" },
			{ title: "Harcourt House, typing pool", text: "", image: "typing-pool.jpg" },
			{ title: "The corridor", text: "", image: "corridor.jpg" },
			{ title: "The far wing", text: "", image: "far-wing.jpg" },
			{ title: "Room 9", text: "The only place nothing comes in.", image: "room-9.jpg" },
			{ title: "The same building in 1979", text: "", image: "office-1979.jpg" },
		] },
		{ id: "models", title: "Models", text: "Built from scratch for this game.", items: [
			{ title: "The Housekeeper", text: "Ribs made of folded sheets, and dozens of room keys.", image: "housekeeper-model.jpg", tall: true },
			{ title: "Kitchen", text: "Louvre windows, a 1960s fridge, a laminex table.", image: "kitchen-corner.jpg" },
		] },
	],
};
