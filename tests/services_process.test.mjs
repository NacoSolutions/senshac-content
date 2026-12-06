import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";

test("Spanish services process accordion contains the expanded WEB SERVICES steps", async () => {
	const expectedTexts = [
		[
			"Diagnóstico de la percepción de marca, qué funciona y qué debe mejorar en términos de operatividad y experiencia del cliente.",
			"Elaboración de una estrategia espacial basada en las necesidades de tu negocio y marca.",
		],
		[
			"Diseñamos el recorrido del cliente y una atmósfera visual capaz de hacer que tu negocio destaque y refleje la identidad de marca.",
			"Completamos el proyecto con la selección de mobiliario, iluminación y materiales, y el diseño de piezas a medida.",
			"Representamos tu espacio en 3D con un alto nivel de detalle para que puedas visualizarlo y tomar decisiones antes de ejecutarlo.",
		],
		[
			"Documentación y Planimetría: Elaboramos una memoria de actuaciones, planos generales, detalles constructivos, libro de acabados y lo que aplique.",
			"Mediciones y presupuestos: Construimos el estado de mediciones y presupuestos desglosados por partidas con nuestros industriales y proveedores.",
		],
		[
			"Un solo interlocutor: Centralizamos la comunicación entre tus necesidades, el proyecto y los distintos equipos implicados en la ejecución.",
			"Supervisión obra y coordinamos montaje con visitas periódicas para comprobar la correcta ejecución de los detalles interiores, materiales y acabados.",
			"Control de calidad final: Revisamos el resultado final para asegurar la calidad de la ejecución y la fidelidad del espacio a la identidad de tu marca.",
		],
	];
	const expectedCounts = [2, 3, 2, 3];

	for (const locale of ["es", "ca", "en"]) {
		const page = JSON.parse(
			await readFile(new URL(`../pages/${locale}/services.json`, import.meta.url), "utf8"),
		);
		const process = page.blocks[4];

		expect(process.items.map((item) => item.details.length)).toEqual(expectedCounts);
		expect(process.items.flatMap((item) => item.details.map((detail) => detail.label))).toEqual(
			Array(10).fill(""),
		);

		if (locale === "es") {
			expect(
				process.items.map((item) =>
					item.details.map((detail) => detail.text.children[0].children[0].text),
				),
			).toEqual(expectedTexts);
		}
	}
});
