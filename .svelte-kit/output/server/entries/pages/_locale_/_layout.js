function load({ params }) {
  const locale = ["en", "fr"].includes(params.locale) ? params.locale : "en";
  return { locale };
}
const trailingSlash = "always";
export {
  load,
  trailingSlash
};
