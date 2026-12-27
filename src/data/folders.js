import { getCollection } from "astro:content";
export const getFolders = async () => (await getCollection("works")).map(w => w.data).sort((a, b) => a.order - b.order);
