import { Routes, Route } from "react-router-dom";
import styled from "styled-components";
import Header from "./Header";
import Nav from "./Nav";
import Footer from "./Footer";
import Home from "../mains/Home";
import Edu from "../mains/Edu";
import Emp from "../mains/Emp";
import Achievements from "../mains/Achievements";
import References from "../mains/References";
import Document from "../mains/Document";
import Credits from "../mains/Credits";

const Page = styled.div`
  width: 80vw;          
  margin: 0 auto;       
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 0 5px #ccc;


  @media screen and (max-width: 700px) {
    width: 95%;
    margin: 10px auto 20px auto;
    padding: 10px;
  }
`;

const Row = styled.div`
  display: flex;
  gap: 16px;

  @media screen and (max-width: 700px) {
    flex-direction: column;
  }
`;

const Side = styled.div`
  width: 240px;

  @media screen and (max-width: 700px) {
    width: 100%;
  }
`;

const Main = styled.div`
  flex: 1;
`;

export default function Root() {
  return (
    <>
      <Header />
      <Page>
        <Row>
          <Side>
            <Nav />
          </Side>
          <Main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/education" element={<Edu />} />
              <Route path="/employment" element={<Emp />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/references" element={<References />} />
              <Route path="/documents" element={<Document />} />
              <Route path="/credits" element={<Credits />} />
            </Routes>
          </Main>
        </Row>
      </Page>
      <Footer />
    </>
  );
}
