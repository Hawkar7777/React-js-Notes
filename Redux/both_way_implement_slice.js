import { createSlice } from "@reduxjs/toolkit";
// import { useDispatch } from "react-redux";

const initialState = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
};

const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    deposit(state, action) {
      state.balance = state.balance + action.payload;
    },

    withdraw(state, action) {
      state.balance = state.balance - action.payload;
    },

    loan: {
      prepare(amount, purpose) {
        return {
          payload: { amount, purpose },
        };
      },
      reducer(state, action) {
        if (state.loan > 0) return;

        state.loanPurpose = action.payload.purpose;
        state.loan = action.payload.amount;
        state.balance = state.balance + action.payload.amount;
      },
    },
    payLoan(state, action) {
      state.loanPurpose = "";
      state.balance = state.balance - state.loan;
      state.loan = 0;
    },
  },
});

export const { deposit, withdraw, loan, payLoan } = accountSlice.actions;

console.log(accountSlice);

export default accountSlice.reducer;
/*
export default function accountReducer(
  state = initialState,
  { type, payload }
) {
  switch (type) {
    case "account/deposit":
      return { ...state, balance: state.balance + payload };

    case "account/withdraw":
      return { ...state, balance: state.balance - payload };

    case "account/loan":
      if (state.loan > 0) return state;
      return {
        ...state,
        balance: state.balance + payload.amount,
        loan: payload.amount,
        loanPurpose: payload.purpose,
      };

    case "account/payLoan":
      return {
        ...state,
        loan: 0,
        loanPurpose: "",
        balance: state.balance - state.loan,
      };
    default:
      return state;
  }
}

// ACTION CREATOR
export function deposit(amount, currency) {
  if (currency === "USD") return { type: "account/deposit", payload: amount };

  return async function (dispatch, getState) {
    const host = "api.frankfurter.app";
    const res = await fetch(
      `https://${host}/latest?amount=${amount}&from=${currency}&to=USD`
    );
    const data = await res.json();
    const converted = data.rates.USD;

    dispatch({ type: "account/deposit", payload: converted });
  };
}
export function withdraw(amount) {
  return { type: "account/withdraw", payload: amount };
}
export function loan(amount, purpose) {
  return { type: "account/loan", payload: { amount, purpose } };
}
export function payLoan() {
  return { type: "account/payLoan" };
}
*/
