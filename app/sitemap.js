import site from "../data/site.json";
import policies from "../data/policies.json";

export const dynamic = "force-static";
export default function sitemap() {
  return ["", "dat-lich/", "dich-vu/", "khai-truong/", "ve-tharo/", "cau-hoi/", "lien-he/", ...site.services.map(({slug}) => `dich-vu/${slug}/`), ...policies.map(({slug}) => `chinh-sach/${slug}/`)].map(path => ({ url: `${site.url}/${path}` }));
}
