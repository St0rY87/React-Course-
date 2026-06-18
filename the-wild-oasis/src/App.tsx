import styled from "styled-components";
import { GlobalStyles } from "./styles/GlobalStyles";
import { Input } from "./ui/Input";
import { Heading } from "./ui/Heading";




const StyledApp = styled.div`
  background-color: tomato;
  padding: 20px;
`;

function App() {
  return (
    <>
      <GlobalStyles />
      <StyledApp>
        <Heading as='h1'>The Wild Oasis</Heading>
        <Input type="number" placeholder="hello" />

        <Heading as='h2'>Check in and out</Heading>
        <Input type="number" placeholder="hello" />

        <Heading as='h3'>Form</Heading>
        <Input type="number" placeholder="hello" />
      </StyledApp>
    </>
  );
}

export default App;
