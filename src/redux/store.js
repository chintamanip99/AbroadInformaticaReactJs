import { createStore } from 'redux';

const SET_STATE = 'components/SET_STATE';

export const setComponentState = (key, defaults, patch) => ({ type: SET_STATE, key, defaults, patch });

function components(state = {}, action) {
  if (action.type !== SET_STATE) return state;
  const prev = state[action.key] || action.defaults;
  const patch = typeof action.patch === 'function' ? action.patch(prev) : action.patch;
  return { ...state, [action.key]: { ...prev, ...patch } };
}

export default createStore(
  components,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);
