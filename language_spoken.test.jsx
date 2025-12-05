import { describe, it, expect } from "vitest";

import { countryExtractor, countryListLookup } from "./language_spoken.tsx";
const inputObject = [
    { name: "Argentina", capital: "Buenos Aires" },
    { name: "Belize", capital: "Belmopan" },
    { name: "Bolivia", capital: "Sucre" },
];

describe("language_spoken", () => {
    it("converts array of country data objects to array of countries", () => {
        const expectedValue = ["Argentina", "Belize", "Bolivia"];
        const actualValue = countryExtractor(inputObject as any);

        expect(actualValue).toEqual(expectedValue);

        // dapat Argentina ang una na value
        expect(actualValue[0]).toBe("Argentina");

        // dapat may 'Belize'
        expect(actualValue).toContain("Belize");

        // Expression actualValue[2] === "Bolivia" dapat true
        expect(actualValue[2] === "Bolivia").toBe(true);

        // actualValue[3] dapat lain 'defined'
        expect(actualValue[3]).toBeUndefined();
    });

    it("fetches list of countries for a language via countryListLookup", async () => {
        const alpha2 = "en"; // English
        const list = await countryListLookup(alpha2);

        // dapat mareturn ang list
        expect(Array.isArray(list)).toBe(true);
        expect(list && list.length).toBeGreaterThan(0);
    });
});
