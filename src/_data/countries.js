import countries from "intl-tel-input/data";

const names = new Intl.DisplayNames(["en"], { type: "region" });
const flag = (iso) =>
  [...iso.toUpperCase()].map((c) => String.fromCodePoint(127397 + c.charCodeAt(0))).join("");

export default countries
  .map((c) => ({ name: names.of(c.iso2.toUpperCase()), flag: flag(c.iso2), dial: c.dialCode }))
  .sort((a, b) => a.name.localeCompare(b.name));
