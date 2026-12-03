import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import Nav from "../components/Nav";
import Search from "../components/Search";
import AddressBar from "../components/AddressBar";
import SongPlayer from "../components/SongPlayer";
import SparkleTrail from "../components/SparkleTrail";
import { DesktopProvider } from "../components/os/Desktop";
import Window from "../components/os/Window";
import BrowserTabs from "../components/os/BrowserTabs";
import DesktopIcons from "../components/os/DesktopIcons";
import Taskbar from "../components/os/Taskbar";
import Terminal from "../components/os/Terminal";
import Notes from "../components/os/Notes";
import Paint from "../components/os/Paint";
import Snake from "../components/os/Snake";
import Resume from "../components/os/Resume";
import GitHubApp from "../components/os/GitHubApp";
import BootScreen from "../components/os/BootScreen";
import Wallpaper from "../components/os/Wallpaper";
import Zoom from "../components/os/Zoom";
import { getSearchIndex } from "../lib/content";
import { EMAIL, SOCIALS, SITE_URL } from "../lib/site";
import "./globals.css";

const DESCRIPTION = "My personal homepage: projects, videos and notes on computer engineering, cloud and AI.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "samy.lol", template: "%s – samy.lol" },
  description: DESCRIPTION,
  openGraph: { siteName: "samy.lol", type: "website", url: "/", title: "samy.lol", description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: "samy.lol", description: DESCRIPTION },
};

// Runs before the page paints so the saved theme doesn't flash the default first.
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="dark")t="night";if(["xp","98","night"].indexOf(t)<0)t="xp";document.documentElement.dataset.theme=t;var d=document.documentElement,w=localStorage.getItem("wall");if(w&&w!=="theme")d.dataset.wall=w;if(localStorage.getItem("booted"))d.dataset.booted="1";var z=Number(localStorage.getItem("zoom"));if(z>0)d.style.setProperty("--zoom",String(z))}catch(e){document.documentElement.dataset.theme="xp"}`;

// Little 88x31 web buttons in the footer
const BADGES = [
  ["samy.lol", "b-site"],
  ["NEXT.JS POWERED", "b-next"],
  ["BEST VIEWED 1024x768", "b-view"],
  ["UNDER CONSTRUCTION", "b-build"],
  ["NO COOKIES", "b-cookie"],
];

export default function RootLayout({ children }) {
  const index = getSearchIndex();
  return (
    <html lang="en" data-theme="xp" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <DesktopProvider>
          <DesktopIcons />

          {/* the main browser window: the website itself */}
          <Window id="browser" flow className="page">
            <div className="menubar" aria-hidden="true">
              <span>File</span><span>Edit</span><span>View</span><span>Favorites</span><span>Tools</span><span>Help</span>
            </div>
            <BrowserTabs />
            <AddressBar />

            <div className="viewport">
              <header className="topbar">
                <Link href="/" className="logo" aria-label="samy.lol home">
                  samy<span>.lol</span>
                </Link>
                <div className="topbar-right">
                  <Search index={index} />
                  <div className="topbar-links">
                    <Link href="/about">Help</Link> | <Link href="/contact">Contact</Link>
                  </div>
                </div>
              </header>

              <Nav />

              <div className="marquee" aria-hidden="true">
                <span>
                  samy.lol ✦ projects ✦ videos ✦ blog ✦ computer engineering, cloud and AI ✦ open the terminal from the start menu ✦
                </span>
              </div>

              <main className="content">{children}</main>

              <footer className="footer">
                <div className="badges" aria-hidden="true">
                  {BADGES.map(([text, cls]) => <span key={text} className={`badge88 ${cls}`}>{text}</span>)}
                </div>
                <div className="footer-links">
                  <Link href="/about">About</Link>
                  <Link href="/projects">Projects</Link>
                  <Link href="/videos">Videos</Link>
                  <Link href="/blog">Blog</Link>
                  <Link href="/contact">Contact</Link>
                  {SOCIALS.map(([label, href]) => (
                    <a key={label} href={href} rel="noopener noreferrer" target="_blank">{label}</a>
                  ))}
                  <a href={`mailto:${EMAIL}`}>E-mail</a>
                </div>
                <p>©2026 samy.lol</p>
              </footer>
            </div>

            <div className="statusbar">
              <span>✔ Done</span>
              <Zoom />
              <span>🌐 Internet</span>
            </div>
          </Window>

          <SongPlayer />
          <Terminal pages={index.map(({ href, title }) => ({ href, title }))} />
          <Notes />
          <Resume />
          <GitHubApp />
          <Paint />
          <Snake />
          <Wallpaper />
          <Taskbar />
        </DesktopProvider>
        <BootScreen />
        <SparkleTrail />
        <Analytics />
      </body>
    </html>
  );
}
