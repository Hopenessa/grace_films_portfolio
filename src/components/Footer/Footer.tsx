import { Container } from "../Shared/Container/Container";
import { Foot, Row } from "./Footer.styles";

export default function Footer() {
  return (
    <Foot>
      <Container>
        <Row>
          <p>© {new Date().getFullYear()} Grace Darling</p>
          <span>Golden Mustang Studio</span>
        </Row>
      </Container>
    </Foot>
  );
}
