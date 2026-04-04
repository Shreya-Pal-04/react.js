import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import productReducer from "./product/productReducer";

const rootReducer = combineReducers({
  product: productReducer
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;