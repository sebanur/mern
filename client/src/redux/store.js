import { combineReducers, applyMiddleware, createStore, compose } from "redux";
import { thunk } from "redux-thunk";
import authReducer from "./reducers/auth";
import modalReducer from "./reducers/modal";
import postReducer from "./reducers/post";

const initialState = {};

const reducer = combineReducers({
  auth: authReducer,
  modal: modalReducer,
  posts: postReducer,
});

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  reducer,
  initialState,
  composeEnhancers(applyMiddleware(thunk)),
);

export default store;
