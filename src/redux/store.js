import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import channels from './channels';

const rootReducer = combineReducers({ channels });

export default createStore(rootReducer, applyMiddleware(thunk));
