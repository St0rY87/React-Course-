const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
  isLoading: false,
};

export function accountReducer(state = initialStateAccount, action: any) {
  switch (action.type) {
    case "account/deposit":
      return { ...state, balance: state.balance + action.payload, isLoading: false };
    case "account/withdraw":
      return { ...state, balance: state.balance - action.payload };
    case "account/requestLoan": {
      if (state.loan > 0) return state;
      //LATER
      return {
        ...state,
        loan: action.payload.amount,
        loanPurpose: action.payload.purpose,
        balance: state.balance + action.payload.amount,
      };
    }
    case "account/payLoan": {
      return { ...state, loan: 0, loanPurpose: "", balance: state.balance - state.loan };
    }
    case "account/convertingCurrency":
      return { ...state, isLoading: true };
    default:
      return state;
  }
}

export function deposit(amount: number, currency: string) {
  if (currency === "USD") return { type: "account/deposit", payload: amount };

  return async function (dispatch: any, getState: {}) {
    dispatch({ type: "account/convertingCurrency" });
    
    fetch(`https://api.frankfurter.dev/v2/rates?base=${currency}&quotes=USD`)
      .then((res) => res.json())
      .then((data) => {
        const converted = Number((amount * data[0].rate).toFixed(2));

        dispatch({ type: "account/deposit", payload: converted });
      })
      .catch((err) => err);
  };
}

export function withdraw(amount: number) {
  return { type: "account/withdraw", payload: amount };
}

export function requestLoan(amount: number, purpose: string) {
  return { type: "account/requestLoan", payload: { amount, purpose } };
}

export function payLoan() {
  return { type: "account/payLoan" };
}
