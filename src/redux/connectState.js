import { connect } from 'react-redux';
import { setComponentState } from './store';

// Gives a component its own slice of the Redux store as props.state / props.setState.
export default function connectState(key, getInitialState) {
  const makeMapState = () => {
    let defaults;
    return (store, props) => {
      const name = typeof key === 'function' ? key(props) : key;
      if (!defaults) defaults = getInitialState(props);
      return { state: store[name] || defaults, name, defaults };
    };
  };
  const merge = ({ state, name, defaults }, { dispatch }, props) => ({
    ...props,
    state,
    setState: patch => dispatch(setComponentState(name, defaults, patch)),
  });
  return connect(makeMapState, dispatch => ({ dispatch }), merge);
}
