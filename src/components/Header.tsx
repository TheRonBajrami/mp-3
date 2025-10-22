import styled from "styled-components";

const HeaderWrap = styled.header`
  width: 80vw;
  margin: 0 auto;
  background: darkcyan;
  color: white;
  padding: 16px;
  text-align: left;

`;

export default function Header() {
  return (
    <HeaderWrap>
      <h1>Ron's Online Resume</h1>
      <p>An online display of Ron's accomplishments</p>
    </HeaderWrap>
  );
}
