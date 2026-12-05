import site from "../data/site.json";

export const serviceDetails = site.services.flatMap(category =>
  category.priceGroups.flatMap(group => group.items.map(item => ({
    category,
    group,
    item,
    path: `/dich-vu/${category.slug}/${item.slug}/`,
    bookingKey: `${category.slug}/${item.slug}`,
  })))
);
