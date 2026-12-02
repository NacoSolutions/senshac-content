import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";

const readCalma = async (locale) =>
	JSON.parse(
		await readFile(new URL(`../projects/${locale}/calma.json`, import.meta.url), "utf8"),
	);

test("Calma case study follows the source structure and stays localized", async () => {
	const pages = Object.fromEntries(
		await Promise.all(["es", "ca", "en"].map(async (locale) => [locale, await readCalma(locale)])),
	);
	const expectedOrder = ["media", "details", "text", "text", "text", "gallery", "text", "gallery", "text", "gallery", "callout"];
	for (const [locale, page] of Object.entries(pages)) {
		expect(page.blocks.map(({ _template }) => _template)).toEqual(expectedOrder);
		expect(page.blocks[0].mediaId).toBe("projects/calma/cover");
		expect(page.blocks[1].area).toBe("50 m²");
		expect(page.blocks.at(-1).link).toBe(`/${locale}/contact?mode=guided`);
		const mediaIds = page.blocks.flatMap((block) =>
			block._template === "gallery" ? block.images.map(({ mediaId }) => mediaId) : [],
		);
		expect(mediaIds).toEqual([
			"projects/calma/materiales", "projects/calma/1", "projects/calma/plan",
			"projects/calma/ejes", "projects/calma/23", "projects/calma/24",
		]);
	}
	expect(pages.es.blocks[2].body.children[0].children[0].text).toContain("Calma es el concepto");
	expect(pages.ca.blocks[2].body.children[0].children[0].text).toContain("Calma és el concepte");
	expect(pages.en.blocks[2].body.children[0].children[0].text).toContain("Calma is the concept");
});
