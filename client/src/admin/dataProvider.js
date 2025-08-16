import jsonServerProvider from "ra-data-json-server";
const httpClient = (url, options = {}) => {
  if (!options.headers) options.headers = new Headers();
  options.headers.set(
    "Authorization",
    `Bearer ${localStorage.getItem("token")}`
  );
  return fetchUtils.fetchJson(url, options);
};
export default jsonServerProvider("http://localhost:5000/api", httpClient);
