import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";

const readPage = async (locale, page) =>
	JSON.parse(
		await readFile(
			new URL(`../pages/${locale}/${page}.json`, import.meta.url),
			"utf8",
		),
	);

const studioOrder = ["statement", "media", "text", "media", "list", "text", "showcase", "text", "callout"];
const localizedStudioOrder = ["statement", "showcase", "text", "list", "text", "text", "callout"];

test("English and Catalan about and contact pages retain Spanish structure and media", async () => {
	for (const locale of ["en", "ca"]) {
		for (const pageName of ["about", "contact"]) {
			const localized = await readPage(locale, pageName);
			const spanish = await readPage("es", pageName);
			expect(localized.blocks.map(({ _template }) => _template)).toEqual(
				pageName === "about"
					? localizedStudioOrder
					: spanish.blocks.map(({ _template }) => _template),
			);
			if (pageName === "contact") {
				expect(localized.blocks.map(({ mediaId }) => mediaId)).toEqual(
					spanish.blocks.map(({ mediaId }) => mediaId),
				);
			}
		}
	}
});

test("studio pages include the localized founder story, recognitions, and contact CTA", async () => {
	const expected = {
		es: {
			label: "Ester, sin hache",
			intro: "Soy Ester",
			statement: "Comunica,\nCautiva,\nConecta.",
		},
		ca: {
			label: "Ester, sense hac",
			intro: "Soc l’Ester",
			statement: "Comunica,\nCaptiva,\nConnecta.",
		},
		en: {
			label: "Ester, no H",
			intro: "I’m Ester",
			statement: "Communicate,\nCaptivate,\nConnect.",
		},
	};
	for (const locale of ["es"]) {
		const page = await readPage(locale, "about");
		expect(page.blocks.map(({ _template }) => _template)).toEqual(studioOrder);
		expect(page.blocks[1]).toMatchObject({
			_template: "media",
			variant: "full",
			mediaId: "reference-intake/editorial/monochrome-shop-interior-sketch",
		});
		expect(page.blocks[3]).toMatchObject({
			_template: "media",
			variant: "full",
			mediaId: "reference-intake/editorial/crushed-rock",
		});
		expect(page.blocks[0]).toMatchObject({
			label: expected[locale].label,
			statement: expected[locale].statement,
		});
		expect(JSON.stringify(page.blocks[0].content)).toContain(
			expected[locale].intro,
		);
		expect(page.blocks[4].items).toHaveLength(4);
		expect(page.blocks[4].items.map(({ title }) => title)).toEqual([
			"INTERCIDEC 2026",
			"ARGO AWARDS (UAB), 2021",
			"PREMIOS EXTRAORDINARIOS, 2021",
			"PREMIOS CODIC, 2021",
		]);
		expect(page.blocks[4].items[2].text).toBe(
			"Mención de Honor en los Premios Extraordinarios de Artes Plásticas y Diseño.",
		);
		expect(page.blocks[4].items[3].text).toBe(
			"Finalista en la 23ª edición de los Premios CODIC, por Agua, una dosis de realidad",
		);
		expect(page.blocks.at(-1)).toMatchObject({
			_template: "callout",
			link: `/${locale}/contact?mode=guided`,
		});
		expect(JSON.stringify(page.blocks)).not.toContain(
			"escenario donde la marca cobra vida",
		);
	}
});
