import styled from "styled-components";
import { Link } from "react-router-dom";

const List = styled.ul`list-style:none;padding:0;margin:0;`;
const Item = styled.li`margin:10px 0;`;
const Btn = styled(Link)`
  display:block; padding:10px 14px; border:2px solid #000; border-radius:8px;
  text-decoration:none; color:#000; font-weight:700; background:#fff;
  &:hover{background:darkcyan; color:#fff;}
`;

export default function Nav(){
  return (
    <nav>
      <List>
        <Item><Btn to="/">Home</Btn></Item>
        <Item><Btn to="/education">Education</Btn></Item>
        <Item><Btn to="/employment">Experience</Btn></Item>
        <Item><Btn to="/achievements">Certifications</Btn></Item>
        <Item><Btn to="/references">References</Btn></Item>
        <Item><Btn to="/documents">Projects</Btn></Item>
      </List>
    </nav>
  );
}
