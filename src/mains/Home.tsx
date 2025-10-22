import styled from "styled-components";
import pfp from "../assets/pfp.jpg";

const Pfp = styled.img`
  width: 200px;
  height: 200px;
  object-fit: cover;
  border-radius: 50%;
  border: 3px solid darkcyan;
  display: block;
  margin: 16px auto;
`;

export default function Home() {
  return (
    <main style={{ textAlign: "center", height: "100vh" }}>
      <title>Resume | Home</title>
      <h3>Home</h3>
      <Pfp src={pfp} alt="Ron portrait" />
      <p>
        Hi, I'm Ron — Welcome to my online resume. Use the menu to explore my
        education, experience, certifications, references, and projects.
      </p>
    </main>
  );
}
