import { ACTION_TYPE } from './action-types';

export const bookRoom = bookingData => ({
    type: ACTION_TYPE.BOOK_ROOM,
    payload: bookingData,
});
