import { ACTION_TYPE } from './action-types';

export const deleteBooking = bookingId => ({
    type: ACTION_TYPE.DELETE_BOOK,
    payload: bookingId,
});
