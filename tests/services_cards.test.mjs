import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";

const richText = (value) =>
	(value?.children ?? [])
		.flatMap((node) => node.children ?? [])
		.map((node) => node.text ?? "")
		.join("\n");

test("Spanish services cards match WEB SERVICES.indd names, copy, and actions", async () => {
	const page = JSON.parse(
		await readFile(
			new URL("../pages/es/services.json", import.meta.url),
			"utf8",
		),
	);
	const cards = page.blocks.find(
		(block) =>
			block._template === "list" &&
			block.items?.some((item) => item.title === "CONSULTORÍA ESTRATÉGICA"),
	);

	expect(
		cards?.items.map((item) => ({
			title: item.title,
			text: richText(item.text),
			action: item.ctaText,
			href: item.href,
		})),
	).toEqual([
		{
			title: "CONSULTORÍA ESTRATÉGICA",
			text: "Sesión intensiva de 90 minutos con entrega de dosier 72h después.\nUna auditoría de tu espacio para detectar oportunidades y tomar decisiones estratégicas.",
			action: "Agenda sesión ↗",
			href: "/es/methods/consultation",
		},
		{
			title: "ESTILISMO / REBRANDING",
			text: "Transformación puntual o estilismo sin cambios de distribución.\nRenueva la imagen de tu negocio y actualiza elementos para alinearlos con tu marca.",
			action: "Cuéntanos qué necesitas ↗",
			href: "/es/contact?service=decorative-restyling",
		},
		{
			title: "PROYECTO INTEGRAL",
			text: "Acompañamiento 360º desde la idea hasta la apertura.\nPara crear un espacio completamente hecho para tu marca.",
			action: "Solicita información ↗",
			href: "/es/contact?service=integral",
		},
	]);
});

test("Catalan and English strategic consultation cards omit the price", async () => {
	for (const [locale, title, offer] of [
		["ca", "CONSULTORIA ESTRATÈGICA", "Sessió intensiva de 90 minuts amb lliurament de dossier 72 h després."],
		["en", "STRATEGIC CONSULTATION", "An intensive 90-minute session with a dossier delivered 72 hours later."],
	]) {
		const page = JSON.parse(
			await readFile(new URL(`../pages/${locale}/services.json`, import.meta.url), "utf8"),
		);
		const list = page.blocks.find(
			(block) => block._template === "list" && block.items?.some((item) => item.title === title),
		);
		const card = list?.items.find((item) => item.title === title);
		expect(richText(card?.text).split("\n")[0]).toBe(offer);
	}

	for (const [locale, title] of [
		["es", "CONSULTORÍA ESTRATÉGICA"],
		["ca", "CONSULTORIA ESTRATÈGICA"],
		["en", "STRATEGIC CONSULTATION"],
	]) {
		const page = JSON.parse(
			await readFile(new URL(`../pages/${locale}/services.json`, import.meta.url), "utf8"),
		);
		const card = page.blocks
			.find((block) => block._template === "list" && block.items?.some((item) => item.title === title))
			?.items.find((item) => item.title === title);
		expect(richText(card?.text)).not.toMatch(/\b(?:295|EUR|IVA|VAT)\b|€/i);
	}
});
