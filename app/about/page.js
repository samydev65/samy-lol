import Link from "next/link";
import Avatar from "../../components/Avatar";
import { DISPLAY_NAME, INTERESTS, SKILLS } from "../../lib/site";

export const metadata = { title: "About", description: "About me, what I do and the tools I use." };

export default function About() {
  return (
    <div className="single">
      <h1 className="page-title">About {DISPLAY_NAME} <small>· the full picture</small></h1>

      <div className="about-grid">
        <div className="box about-figure">
          <div className="box-title">me.3d</div>
          <div className="box-body">
            <Avatar width={224} />
          </div>
        </div>

        <div>
          <div className="box">
            <div className="box-title">About me</div>
            <div className="box-body">
              <p>
                I&apos;m <b>Sammy</b>. I&apos;m interested in computer engineering and how computers work at
                every level, from circuits up to the cloud. Lately I&apos;ve been focused on AI.
              </p>
              <p>
                I build things in my free time, from hardware prototypes to web apps like{" "}
                <Link href="/projects/samy-lol">this site</Link>. I learn best by making stuff, so most of what I
                know came from projects. You can read about them on my <Link href="/blog">blog</Link> or see
                the code on <a href="https://github.com/samydev65" target="_blank" rel="noopener noreferrer">GitHub</a>.
              </p>
            </div>
          </div>

          <div className="box">
            <div className="box-title">Skills</div>
            <table className="kv">
              <tbody>
                {SKILLS.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
              </tbody>
            </table>
          </div>

          <div className="box">
            <div className="box-title">Interests</div>
            <table className="kv">
              <tbody>
                {INTERESTS.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
