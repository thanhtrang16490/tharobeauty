import { notFound } from "next/navigation";
import policies from "../../../data/policies.json";
import site from "../../../data/site.json";

export const generateStaticParams = () => policies.map(({slug}) => ({slug}));
async function findPolicy(params) {
  const { slug } = await params;
  return policies.find(item => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }) {
  const policy = await findPolicy(params);
  return { title: policy.title, description: policy.intro, alternates: { canonical: `/chinh-sach/${policy.slug}/` } };
}
export default async function Policy({ params }) {
  const policy = await findPolicy(params);
  return <main id="noi-dung" className="shell policy">
    <a className="text-link" href="/">← Về trang chủ</a>
    <h1>{policy.title}</h1>
    <p className="lead">{policy.intro}</p>
    {policy.sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    <section><h2>Thông tin liên hệ</h2><p>{site.operator?.name ?? site.name}<br />{site.address}<br /><a href={`tel:${site.tel}`}>{site.phone}</a><br /><a href={`mailto:${site.email}`}>{site.email}</a></p>
    {site.operator && <p>Mã số đăng ký hoặc mã số thuế {site.operator.registrationNumber}<br />Cơ quan cấp {site.operator.authority} · Ngày cấp {site.operator.issuedDate}</p>}</section>
    <nav className="policy-nav" aria-label="Các chính sách khác">{policies.filter(item => item.slug !== policy.slug).map(item => <a key={item.slug} href={`/chinh-sach/${item.slug}/`}>{item.title}</a>)}</nav>
  </main>;
}
