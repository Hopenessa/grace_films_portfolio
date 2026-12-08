import { Mail, Instagram } from "lucide-react";
import { contact } from "../../data/portfolio";
import { Container } from "../Shared/Container/Container";
import SectionHeading from "../Shared/SectionHeading/SectionHeading";
import { Section, Layout, Copy, Links } from "./Contact.styles";
export default function Contact() {
  return (
    <Section id="contact" aria-labelledby="contact-heading">
      <Container>
        <SectionHeading title="Contact" id="contact-heading" eyebrow="Collaboration" />
        <Layout>
          <Copy>
            <h3>Scripts, rights & collaborations</h3>
            <p>
              If you’re writing about a script, include its title. If you have a
              project in mind, tell me a little about it.
            </p>
          </Copy>
          <Links aria-label="Get in touch">
            <a href={"mailto:" + contact.email}>
              <Mail aria-hidden="true" size={19} />
              <span>
                <small>Get in touch</small>
                <span>{contact.email}</span>
              </span>
            </a>

            <a
              aria-label="Instagram @gracedarlin.g (opens in a new tab)"
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram aria-hidden="true" size={19} />
              <span>
                <small>Instagram</small>
                <span>@gracedarlin.g</span>
              </span>
            </a>
          </Links>
        </Layout>
      </Container>
    </Section>
  );
}
