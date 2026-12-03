import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";

const readDoley = async (locale) =>
	JSON.parse(
		await readFile(new URL(`../projects/${locale}/doley.json`, import.meta.url), "utf8"),
	);

test("Doley material gallery uses the verified composite board in every locale", async () => {
	const expectedAlt = {
		es: "Panel de materiales de Doley con estuco de cal, roble claro, arcilla rosa, acero cepillado y terrazo reciclado",
		en: "Doley material board showing lime stucco, light oak, dusty pink clay, brushed steel and recycled terrazzo",
		ca: "Panell de materials de Doley amb estuc de calç, roure clar, argila rosa, acer raspallat i terratzo reciclat",
	};
	const replacedIds = [
		"projects/doley/material-01-stucco",
		"projects/doley/material-02-oak",
		"projects/doley/material-03-clay",
		"projects/doley/material-04-steel",
		"projects/doley/material-05-terrazzo",
	];

	for (const locale of ["es", "en", "ca"]) {
		const page = await readDoley(locale);
		const galleries = page.blocks.filter((block) => block._template === "gallery");
		const materialGallery = galleries.find(({ images }) =>
			images.some(({ mediaId }) => mediaId === "projects/doley/material-board"),
		);

		expect(materialGallery.cols).toBe(3);
		expect(materialGallery.images).toEqual([
			{ mediaId: "projects/doley/material-board", alt: expectedAlt[locale] },
		]);
		const mediaIds = galleries.flatMap(({ images }) => images.map(({ mediaId }) => mediaId));
		for (const mediaId of replacedIds) expect(mediaIds).not.toContain(mediaId);
	}
});
