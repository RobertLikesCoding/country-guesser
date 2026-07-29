import { it, expect, describe, beforeEach } from "vitest";
import { useCountries } from "../js/gameFunctions";
import { countriesList } from "../js/countries";

describe("useCountries", () => {
  describe("updateRemainingCountries", () => {
    let countries;
    let remainingCountriesList;
    const solution = {
      continent: "europe",
      country: {
        name: "Germany",
        flag: "🇩🇪",
      },
    };
    beforeEach(() => {
      countries = useCountries();
      remainingCountriesList = countries.resetRemainingCountries();
    });

    it("removes solution country from remaining countries", () => {
      const originalLength = remainingCountriesList[solution.continent].length;
      countries.createCurrentOptions();
      countries.updateRemainingCountries(solution);

      expect(remainingCountriesList[solution.continent]).not.toContainEqual(
        solution.country,
      );
      expect(originalLength).not.toEqual(
        remainingCountriesList[solution.continent].length,
      );
    });

    it("removes a continent with no countries in it", () => {
      const minimalList = {
        europe: [{ name: "Germany", flag: "🇩🇪" }],
        america: [
          { name: "Canada", flag: "🇨🇦" },
          { name: "Mexico", flag: "🇲🇽" },
        ],
      };

      const countries = useCountries(minimalList);
      remainingCountriesList = countries.resetRemainingCountries();
      countries.createCurrentOptions();
      countries.updateRemainingCountries(solution);

      expect(Object.keys(remainingCountriesList).length).toBe(1);
      expect(Object.keys(remainingCountriesList)).not.toContain("europe");
    });

    it("does nothing if no current continent exists", () => {
      const originalLength = remainingCountriesList[solution.continent].length;
      countries.updateRemainingCountries(solution);

      expect(remainingCountriesList[solution.continent]).toContainEqual(
        solution.country,
      );
      expect(originalLength).toEqual(
        remainingCountriesList[solution.continent].length,
      );
    });
  });

  describe("resetRemainingCountries", () => {
    let countries;
    beforeEach(() => {
      countries = useCountries();
    });

    it("resets the remainingCountries to the full list", () => {
      expect(countries.resetRemainingCountries()).toEqual(countriesList);
    });
  });

  describe("createCurrentOptions", () => {
    let countries;
    beforeEach(() => {
      countries = useCountries();
    });

    it("returns an object with three countries", () => {
      countries.createCurrentOptions();
      const options = countries.getCurrentOptions();

      expect(options.length).toBe(3);
      expect(options[0]).toMatchObject({
        continent: expect.any(String),
        country: {
          name: expect.any(String),
          flag: expect.any(String),
        },
      });
    });

    it("returns no duplicate options", () => {
      countries.createCurrentOptions();
      const options = countries.getCurrentOptions();

      const countryNames = options.map((c) => c.country.name);
      expect(countryNames.length).toEqual(new Set(countryNames).size);
    });

    it("resets options to an empty array", () => {
      const countries = useCountries({
        Europe: [
          { name: "Testland", flag: "🏳️" },
          { name: "Otherland", flag: "🏳️" },
          { name: "Thirdland", flag: "🏳️" },
          { name: "Fourthland", flag: "🏳️" },
        ],
      });

      // exhaust all 4 countries, one solution per round
      for (let i = 0; i < 4; i++) {
        countries.createCurrentOptions();
        const options = countries.getCurrentOptions();
        const solutionIndex = countries.setSolutionIndex(options);
        countries.updateRemainingCountries(options[solutionIndex]);
      }

      // now nothing left
      countries.createCurrentOptions();
      expect(countries.getCurrentOptions()).toEqual([]);
    });
  });

  describe("setSolutionIndex", () => {
    it("returns the index of the selected solution after shuffling", () => {
      const countries = useCountries();
      countries.resetRemainingCountries();

      countries.createCurrentOptions();
      const options = countries.getCurrentOptions();
      const solutionIndex = countries.setSolutionIndex(options);
      const shuffledOptions = [...options];
      const [solutionOption] = shuffledOptions.splice(solutionIndex, 1);
      shuffledOptions.push(solutionOption);

      expect(countries.setSolutionIndex(shuffledOptions)).toBe(2);
    });
  });
});
