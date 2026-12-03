import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";

const readCalma = async (locale) =>
	JSON.parse(
		await readFile(new URL(`../projects/${locale}/calma.json`, import.meta.url), "utf8"),
	);

const expectedOrder = ["media", "details", "text", "text", "text", "gallery", "text", "gallery", "text", "gallery", "callout"];

test("Calma case study follows the source structure and stays localized", async () => {
	const pages = Object.fromEntries(
		await Promise.all(["es", "ca", "en"].map(async (locale) => [locale, await readCalma(locale)])),
	);
	for (const [locale, page] of Object.entries(pages)) {
		const localeOrder = locale === "es"
			? ["media", "details", "text", "text", "text", "gallery", "text", "text", "gallery", "text", "gallery", "callout"]
			: expectedOrder;
		expect(page.blocks.map(({ _template }) => _template)).toEqual(localeOrder);
		expect(page.blocks[0].mediaId).toBe("projects/calma/cover");
		if (locale !== "es") expect(page.blocks[1].area).toBe("50 m²");
		expect(page.blocks.at(-1).link).toBe(`/${locale}/contact?mode=guided`);
		const mediaIds = page.blocks.flatMap((block) =>
			block._template === "gallery" ? block.images.map(({ mediaId }) => mediaId) : [],
		);
		expect(mediaIds).toEqual([
			"projects/calma/materiales", "projects/calma/1", "projects/calma/23",
			"projects/calma/plan", "projects/calma/ejes", "projects/calma/room-2026-11-24",
			"projects/calma/4", "projects/calma/18", "projects/calma/24",
			"projects/calma/room-2026-11-20", "projects/calma/25",
		]);
		const galleries = page.blocks.filter((block) => block._template === "gallery");
		expect(galleries.map(({ images }) => images.map(({ mediaId }) => mediaId))).toEqual([
			["projects/calma/materiales", "projects/calma/1", "projects/calma/23"],
			["projects/calma/plan", "projects/calma/ejes"],
			[
				"projects/calma/room-2026-11-24", "projects/calma/4", "projects/calma/18",
				"projects/calma/24", "projects/calma/room-2026-11-20", "projects/calma/25",
			],
		]);
	}

	const spanish = pages.es;
	const spanishOrder = [
		"media", "details", "text", "text", "text", "gallery", "text", "text", "gallery", "text", "gallery", "callout",
	];
	expect(spanish.blocks.map(({ _template }) => _template)).toEqual(spanishOrder);
	expect(spanish.blocks[2].body.children[0].children[0].text).toContain("Calma es el concepto");
	expect(pages.ca.blocks[2].body.children[0].children[0].text).toContain("Calma és el concepte");
	expect(pages.en.blocks[2].body.children[0].children[0].text).toContain("Calma is the concept");

	const details = spanish.blocks[1];
	expect(details.subtitle).toBe("La convivencia en equilibrio. 2º ACCÉSIT / PREMIOS INTERCIDEC 2026: Family Room Experience.");
	expect(details.services).toBe("HABITACIÓN FAMILIAR DE HOTEL / 50 m²");
	expect(details.servicesLabel).toBe("");
	expect(details.category).toBe("Propuesta presentada con noordstudio_");
	expect(details.categoryLabel).toBe("");
	expect(details.area).toBe("");
	expect(details.areaLabel).toBe("");
	expect(details.location).toBe("");
	expect(details.locationLabel).toBe("");

	const intro = spanish.blocks[6];
	const strategy = spanish.blocks[7];
	const distribution = spanish.blocks[9];
	expect(intro.title).toBeUndefined();
	expect(intro.body.children[0].children[0].text).toBe("De extremo a extremo, la vivienda evoluciona desde los espacios de convivencia familiar (arriba) hacia el ámbito más reservado: la suite principal, visible en el plano inferior.");
	expect(strategy.title).toBe("ESTRATEGIA ESPACIAL");
	expect(strategy.body.children.map((paragraph) => paragraph.children[0].text)).toEqual([
		"CALMA plantea una distribución centrada en la flexibilidad, la conectividad y el confort, organizada sobre dos grandes ejes longitudinales conectores que crean un sistema de movimiento intuitivo.",
		"La circulación se estudia desde el punto de partida de los dos dormitorios y queda marcado por la relación que guardan con el bloque central comprendido por el lavabo y la zona de baño.",
		"La distribución se articula así mediante un gradiente de privacidad que va de izquierda a derecha —del área común a la zona privada— y se materializa con dos circuitos de paso independientes que garantizan una circulación fluida y sin interferencias.",
	]);
	expect(distribution.body.children[0].children[0].text).toBe("La relación flexible entre el dormitorio central y la zona compartida permite conectar ambos espacios sin comprometer la intimidad de sus ocupantes, adaptándose así a distintas situaciones, tipos de familias y grupos.");
	expect(distribution.body.children.map((paragraph) => paragraph.children[0].text)).toEqual([
		"La relación flexible entre el dormitorio central y la zona compartida permite conectar ambos espacios sin comprometer la intimidad de sus ocupantes, adaptándose así a distintas situaciones, tipos de familias y grupos.",
		"Arriba:",
		"El bloque central se divide en aseo y baño para agilizar rutinas a través del uso simultáneo. El aseo conecta con el pasillo —cuya estética envolvente delimita la zona de descanso respecto al área común—, mientras que el baño dispone de acceso directo desde ambos dormitorios.",
		"Abajo:",
		"Las diversas capas de luz ayudan a generar una atmósfera tranquila cuando cae el sol en el dormitorio principal.",
	]);
});
