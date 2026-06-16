import styled from "styled-components";
import { GlobalStyles } from "./styles/GlobalStyles";
import { Input } from "./ui/Input";

const H1 = styled.h1`
  font-size: 30px;
  font-weight: 600;
  background-color: var(--color-brand-200);
`;


const StyledApp = styled.div`
  background-color: tomato;
  padding: 20px;
`;

function App() {
  return (
    <>
      <GlobalStyles />
      <StyledApp>
        <H1>The Wild Oasis</H1>
        <Input type="number" placeholder="hello" />
      </StyledApp>
    </>
  );
}

export default App;
