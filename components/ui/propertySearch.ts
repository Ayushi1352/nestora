/**
 * The hero's search and the property listings talk through one window event: the search sends the chosen location,
 * type and buy/rent, the listings filter on them. "" means "any".
 */
export type PropertySearch = {
  city: string;
  category: string;
  status: string;
};

export const PROPERTY_SEARCH_EVENT = "nestora:property-search";

export const emptySearch: PropertySearch = { city: "", category: "", status: "" };

export const sendPropertySearch = (search: PropertySearch) => {
  window.dispatchEvent(new CustomEvent<PropertySearch>(PROPERTY_SEARCH_EVENT, { detail: search }));
};
