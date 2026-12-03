import ContactForm from "../../components/ContactForm";
import { DISPLAY_NAME, EMAIL, SOCIALS } from "../../lib/site";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="single">
      <h1 className="page-title">Send {DISPLAY_NAME} a Message</h1>

      <div className="box">
        <div className="box-title">✉️ New Message</div>
        <div className="box-body">
          <p>Want to reach me about a project, a collab or the site? Fill this in and it lands straight in my inbox.</p>
          <ContactForm />
        </div>
      </div>

      <div className="box">
        <div className="box-title">Other ways to find me</div>
        <table className="kv">
          <tbody>
            <tr><th>E-mail</th><td><a href={`mailto:${EMAIL}`}>{EMAIL}</a></td></tr>
            {SOCIALS.map(([label, href, text]) => (
              <tr key={label}><th>{label}</th><td><a href={href} rel="noopener noreferrer" target="_blank">{text}</a></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
