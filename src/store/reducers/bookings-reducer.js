import { ACTION_TYPE } from '../../actions/action-types';

const initialBookingsState = [];

export const bookingsReducer = (state = initialBookingsState, action) => {
    const { type, payload } = action;

    switch (type) {
        case ACTION_TYPE.GET_BOOKINGS: {
            return payload;
        }
        case ACTION_TYPE.BOOK_ROOM: {
            return [...state, payload];
        }
        case ACTION_TYPE.DELETE_BOOK: {
            return state.filter(booking => booking.id !== payload);
        }
        default:
            return state;
    }
};
