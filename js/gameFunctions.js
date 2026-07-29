import { countriesList } from "./countries.js";
import { getRandomInt, shuffle } from "./utils.js";

export function useCountries(list = countriesList) {
  let remainingCountriesList;
  let currentContinent;
  let currentOptions = [];
  let currentSolution = null;
  const allCountriesCount = Object.values(countriesList).flat().length;
  resetRemainingCountries();

  function createCurrentOptions() {
    if (Object.keys(remainingCountriesList).length === 0) {
      currentOptions = [];
      return;
    }

    // reset options array
    currentOptions = [];
    const continents = Object.keys(remainingCountriesList);
    // add solution country from remaining countries
    addToOptions(remainingCountriesList, true);

    // other countries are added from the complete list so the options don't narrow down
    while (currentOptions.length < 3) {
      addToOptions(list);
    }

    currentOptions = shuffle(currentOptions);
  }

  function getCurrentOptions() {
    return currentOptions;
  }

  function updateRemainingCountries(solution) {
    if (!currentContinent) return;

    const filteredCountries = remainingCountriesList[solution.continent].filter(
      (c) => {
        return c.name !== solution.country.name;
      },
    );

    remainingCountriesList[solution.continent] = filteredCountries;
    if (remainingCountriesList[solution.continent].length === 0) {
      // remove empty continents
      delete remainingCountriesList[solution.continent];
    }
  }

  function getSolutionIndex(countryOptions) {
    if (!currentSolution) {
      return -1;
    }

    return countryOptions.findIndex((option) => {
      return option.country.name === currentSolution.country.name;
    });
  }

  function resetRemainingCountries() {
    return (remainingCountriesList = { ...list });
  }

  function addToOptions(sourceList, isSolution = false) {
    const continents = Object.keys(sourceList);
    currentContinent = continents[getRandomInt(continents.length)];

    const randomCountry =
      sourceList[currentContinent][
        getRandomInt(sourceList[currentContinent].length)
      ];

    if (currentOptions.some((c) => c.country.name === randomCountry.name)) {
      return;
    }

    const option = {
      continent: currentContinent,
      country: randomCountry,
    };

    currentOptions.push(option);

    if (isSolution) {
      currentSolution = option;
    }
  }

  function getCountryCount() {
    const remainingCountries = Object.values(remainingCountriesList);
    return allCountriesCount - remainingCountries.flat().length;
  }

  function progressInPercent(progressCount) {
    return (progressCount / allCountriesCount) * 100;
  }

  return {
    createCurrentOptions,
    getCurrentOptions,
    updateRemainingCountries,
    resetRemainingCountries,
    getSolutionIndex,
    getCountryCount,
    progressInPercent,
  };
}
