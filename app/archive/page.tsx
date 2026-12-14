import { getIssues } from "@/lib/issues";
import SignupForm from "@/components/SignupForm";
export const metadata = { title: "Archive", description: "Every Short Stack Daily issue: 5 AI picks a day, each with a 10-minute try-it step.", alternates: { canonical: "https://shortstackdaily.com/archive" } };
export default function Archive() {
  return (<main className="page"><h1>Archive</h1><p className="sub">Every issue, newest first.</p>
    <section className="issue-top-cta"><p className="mono"><b>Get 5 AI picks like these every weekday at 7am MT.</b> Free, plus 50 vibe-coding prompts when you confirm.</p><SignupForm compact placement="archive_top" /></section>
    <ul className="arch">{getIssues().map(i => (<li key={i.slug}><a href={`/archive/${i.slug}`}><span className="mono dim">{i.date}</span><span>{i.title}</span><span className="dim">{i.picks[0]?.title}</span></a></li>))}</ul></main>);
}
