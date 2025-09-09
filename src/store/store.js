import { createStore, applyMiddleware, combineReducers } from 'redux';
import { thunk } from 'redux-thunk';
import { userReducer, roomReducer, bookingsReducer } from './reducers';

const reducers = combineReducers({
    user: userReducer,
    rooms: roomReducer,
    bookings: bookingsReducer,
});

const store = createStore(reducers, applyMiddleware(thunk));

export default store;
