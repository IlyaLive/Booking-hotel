import { ACTION_TYPE } from './action-types';

export const getBookingsAction = data => ({
    type: ACTION_TYPE.GET_BOOKINGS,
    payload: data,
});
