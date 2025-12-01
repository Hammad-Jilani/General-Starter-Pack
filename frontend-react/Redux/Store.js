import { applyMiddleware, combineReducers, legacy_createStore } from "redux";
import authReducer from "./Reducer";
import { thunk } from "redux-thunk";
import { LOGOUT } from "./Actions";

const appReducer = combineReducers({
  auth: authReducer,
});

const rootReducer = (state, action) => {
  if (action.type == LOGOUT) {
    state = undefined;
  }
  return appReducer(state, action);
};
export const store = legacy_createStore(rootReducer, applyMiddleware(thunk));
