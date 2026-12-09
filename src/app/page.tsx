import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { Icon, IconTile } from "@/components/Icon";
import { CONTACT_PHONE, PORTFOLIO, SERVICES, SITE_NAME } from "@/lib/constants";

const STEPS = [
  { icon: "chat", t: "ปรึกษาฟรี", d: "ส่งรายละเอียดงานผ่านฟอร์ม ทีมงานติดต่อกลับเพื่อสรุปความต้องการ" },
  { icon: "receipt", t: "ออกแบบ + เสนอราคา", d: "รับใบเสนอราคาออนไลน์ กดอนุมัติได้ในระบบ" },
  { icon: "code", t: "พัฒนา + ทดสอบ", d: "ติดตามความคืบหน้า คุยงาน ส่งไฟล์ได้ในหน้างานของคุณ" },
  { icon: "shield", t: "ส่งมอบ + ดูแลต่อ", d: "ส่งมอบพร้อมซอร์สโค้ด มีบริการดูแลรายเดือน" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="grid-bg relative overflow-hidden">
          <div className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,#7B5CFF2A,transparent_65%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
            <div>
              <p className="font-mono text-sm text-brand">// DIGITAL &amp; WEB3 STUDIO</p>
              <h1 className="mt-4 font-display text-6xl font-bold leading-[0.98] tracking-tight text-[#7B6CF6] md:text-7xl">
                Web.<br />Apps.<br />Tokens.<br /><span className="grad-text">On-chain.</span>
              </h1>
              <p className="mt-6 max-w-xl text-xl leading-relaxed">รับทำเว็บไซต์ ออกแบบ สร้างแอป สร้างเหรียญ และพัฒนาระบบบนบล็อกเชน <span className="text-muted">— ครบจบในทีมเดียว</span></p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/request" className="btn btn-primary !px-6 !py-3.5 text-base">ขอใบเสนอราคาฟรี <Icon name="arrow" size={18} /></Link>
                <a href={`tel:${CONTACT_PHONE.replace(/-/g, "")}`} className="btn btn-ghost !px-6 !py-3.5 text-base"><Icon name="phone" size={18} className="text-brand" /> {CONTACT_PHONE}</a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
              <div className="rounded-2xl border border-[#2D3163] bg-[#15173D] shadow-2xl shadow-indigo-900/20">
                <div className="flex h-9 items-center gap-1.5 border-b border-[#2D3163] px-4"><span className="h-2.5 w-2.5 rounded-full bg-[#3D4280]" /><span className="h-2.5 w-2.5 rounded-full bg-[#3D4280]" /><span className="h-2.5 w-2.5 rounded-full bg-[#3D4280]" /><span className="ml-3 font-mono text-xs text-[#7F85BC]">yourbrand.com</span></div>
                <div className="space-y-3 p-5"><div className="h-3.5 w-3/5 rounded bg-white" /><div className="h-2.5 w-4/5 rounded bg-[#3D4280]" /><div className="h-2.5 w-2/3 rounded bg-[#3D4280]" /><div className="flex gap-2 pt-1"><div className="grad h-8 w-28 rounded-lg" /><div className="h-8 w-24 rounded-lg border border-[#3D4280]" /></div><div className="grid grid-cols-3 gap-2 pt-1"><div className="h-14 rounded-lg bg-[#21245A]" /><div className="h-14 rounded-lg bg-[#21245A]" /><div className="h-14 rounded-lg bg-[#21245A]" /></div></div>
              </div>
              <div className="relative -mt-10 ml-10 rounded-2xl border border-[#2D3163] bg-[#0F1133] p-5 font-mono text-sm leading-relaxed text-[#AEB3E0] shadow-2xl shadow-indigo-900/30">
                <div><span className="text-[#8B7CFF]">contract</span> <span className="text-white">Token</span> <span className="text-[#8B7CFF]">is</span> ERC20 {"{"}</div>
                <div className="pl-4"><span className="text-[#8B7CFF]">constructor</span>() ERC20(</div>
                <div className="pl-8"><span className="text-cyan-300">&quot;Your Token&quot;</span>, <span className="text-cyan-300">&quot;YTK&quot;</span>) {"{"}</div>
                <div className="pl-8">_mint(msg.sender, supply);</div><div className="pl-4">{"}"}</div><div>{"}"}</div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
          <p className="font-mono text-sm text-brand">// WHAT WE DO</p>
          <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">บริการของเรา <span className="grad-text">ครบจบที่เดียว</span></h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <div key={s.key} className="card p-6 shadow-sm">
                <div className="flex items-center justify-between"><IconTile name={s.icon} size={48} /><span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")} — {s.en.toUpperCase()}</span></div>
                <h3 className="mt-4 text-2xl font-semibold">{s.th}</h3>
                <ul className="mt-2 space-y-1 text-muted">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <Link href={`/request?service=${s.key}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">ขอราคา <Icon name="arrow" size={16} /></Link>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="scroll-mt-20 bg-surf py-20">
          <div className="mx-auto max-w-6xl px-5">
            <p className="font-mono text-sm text-brand">// RECENT WORK</p>
            <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">ผลงานของเรา <span className="grad-text">ใช้งานจริง</span></h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {PORTFOLIO.map((w) => (
                <a key={w.url} href={w.url} target="_blank" rel="noopener noreferrer" className="card group block p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                  <div className="font-mono text-xs text-brand">PROJECT</div>
                  <h3 className="mt-1 font-display text-2xl font-bold">{w.name}</h3>
                  <p className="mt-2 text-muted">{w.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{w.tags.map((t) => <span key={t} className="rounded-full bg-[#EEEFFF] px-3 py-1 text-xs font-semibold text-[#3A2BD6]">{t}</span>)}</div>
                  <div className="mt-4 flex items-center gap-2 font-mono text-sm"><Icon name="globe" size={16} className="text-brand" />{w.host} <Icon name="arrow" size={14} className="transition group-hover:translate-x-1" /></div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
          <p className="font-mono text-sm text-brand">// HOW IT WORKS</p>
          <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">ขั้นตอนง่ายๆ 4 ขั้น</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.t} className="card p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEEFFF] text-brand"><Icon name={s.icon} size={22} /></span>
                <div className="mt-4 font-mono text-xs text-brand">STEP 0{i + 1}</div>
                <h3 className="mt-1 text-lg font-semibold">{s.t}</h3>
                <p className="mt-1 text-sm text-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 pb-20">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 rounded-3xl bg-navy p-8 text-white md:p-12">
            <div>
              <h2 className="font-display text-3xl font-bold md:text-4xl">พร้อมเริ่มโปรเจกต์ของคุณแล้วหรือยัง?</h2>
              <p className="mt-2 text-[#C4C8EE]">ปรึกษาและประเมินราคาฟรี · โทร {CONTACT_PHONE}</p>
            </div>
            <Link href="/request" className="btn btn-primary !px-7 !py-4 text-base">ส่งรายละเอียดงาน <Icon name="arrow" size={18} /></Link>
          </div>
        </section>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} {SITE_NAME} · โทร {CONTACT_PHONE}</footer>
    </>
  );
}
