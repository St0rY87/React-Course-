import { combineReducers, createStore } from "redux";

const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
};
const initialStateCustomer = {
  fullName: "",
  nationalID: "",
  createdAt: "",
};

function accountReducer(state = initialStateAccount, action: any) {
  switch (action.type) {
    case "account/deposit":
      return { ...state, balance: state.balance + action.payload };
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
    default:
      return state;
  }
}

function customerReducer(state = initialStateCustomer, action) {
  switch (action.type) {
    case "customer/createCustomer":
      return {
        ...state,
        fullName: action.payload.fullName,
        nationalID: action.payload.nationalID,
        createdAt: action.payload.createdAt,
      };
    case "customer/updateName":
      return { ...state, fullName: action.payload };
    default:
      return state;
  }
}

const rootReducer = combineReducers({
  account: accountReducer,
  customer: customerReducer,
});

const store = createStore(rootReducer);

store.dispatch({ type: "account/deposit", payload: 1500 });
console.log(store.getState());
store.dispatch({ type: "account/withdraw", payload: 500 });
console.log(store.getState());

store.dispatch({
  type: "account/requestLoan",
  payload: {
    purpose: "Buy a car",
    amount: 1000,
  },
});
console.log(store.getState());

store.dispatch({ type: "account/payLoan" });
console.log(store.getState());
store.dispatch(deposit(3000));
console.log(store.getState());
store.dispatch(withdraw(2000));
console.log(store.getState());
store.dispatch(requestLoan(2000, "buy a helicopter"));
console.log(store.getState());
store.dispatch(payLoan());
console.log(store.getState());

function deposit(amount: number) {
  return { type: "account/deposit", payload: amount };
}

function withdraw(amount: number) {
  return { type: "account/withdraw", payload: amount };
}

function requestLoan(amount: number, purpose: string) {
  return { type: "account/requestLoan", payload: { amount, purpose } };
}

function payLoan() {
  return { type: "account/payLoan" };
}

function createCustomer(fullName: string, nationalID: string) {
  return { type: "customer/createCustomer", payload: { fullName, nationalID, createdAt: new Date().toISOString() } };
}

function updateName(fullName: string) {
  return { type: "customer/updateName", payload: fullName };
}

store.dispatch(createCustomer("Dmitriy Savin", "22433737"));
console.log(store.getState());
store.dispatch(deposit(337))
console.log(store.getState());
