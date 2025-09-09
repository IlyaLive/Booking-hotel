import { ACTION_TYPE } from './action-types';

export const getRoom = rooms => ({
    type: ACTION_TYPE.GET_ROOMS,
    payload: rooms,
});
