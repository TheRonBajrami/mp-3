import styled from "styled-components";
import { Link } from "react-router-dom";

const FooterWrap = styled.footer`
  background: darkcyan;
  color: white;
  margin: 0 auto;
  padding: 10px;
  text-align: center;
  margin-top: 20px;
  width: 80vw;

`;

export default function Footer() {
  return (
    <FooterWrap>
      © All Rights Reserved by Ron.{" "}
      <Link to="/credits" style={{ color: "white", textDecoration: "underline" }}>
        Credits
      </Link>
    </FooterWrap>
  );
}
