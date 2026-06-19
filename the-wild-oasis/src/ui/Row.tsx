import styled, { css } from "styled-components";

export type RowProps = {
    type?: RowTypes
}

 export type RowTypes = 'horizontal' | 'vertical';

// export const Row = styled.div<RowProps>`
//   display: flex;

//   ${(props) =>
//     props.type === "horizontal" &&
//     css`
//       justify-content: space-between;
//       align-items: center;
//     `}
//   ${(props) =>
//     props.type === "vertical" &&
//     css`
//       flex-direction: column;
//       gap: 1.6rem;
//     `}
// `;

const getRowType = (type?: RowTypes) => type ?? 'vertical';

const Row = styled.div<RowProps>`
  display: flex;

  ${(props) =>
    getRowType(props.type) === "horizontal" &&
    css`
      justify-content: space-between;
      align-items: center;
    `}
  ${(props) =>
    getRowType(props.type) === "vertical" &&
    css`
      flex-direction: column;
      gap: 1.6rem;
    `}
`;

export default Row