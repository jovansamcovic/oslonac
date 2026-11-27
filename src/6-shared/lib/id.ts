/** Kratak nasumičan ID za mock zapise. */
export const createId = (prefix = "id") =>
  `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
