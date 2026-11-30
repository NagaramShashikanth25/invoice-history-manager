"use strict";
async function loadCountries() {
  const select = document.getElementById("country");
  const note = document.getElementById("countryNote");
  try {
    const response = await fetch("https://restcountries.com/v3.1/all?fields=name,cca2", { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const countries = await response.json();
    if (!Array.isArray(countries)) throw new Error("Unexpected API response");
    const selected = select.value;
    const names = [...new Set(countries.map(c => c.name?.common).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    select.replaceChildren();
    for (const name of names) { const option = document.createElement("option"); option.value = name; option.textContent = name; select.append(option); }
    select.value = names.includes(selected) ? selected : "India";
    note.textContent = "Countries loaded from REST Countries API.";
  } catch (error) {
    console.warn("Country API unavailable:", error);
    note.textContent = "Country API unavailable; you can still create invoices.";
  }
}
