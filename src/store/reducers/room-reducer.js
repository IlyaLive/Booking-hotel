import { ACTION_TYPE } from '../../actions/action-types';

const initialRoomState = [];

export const roomReducer = (state = initialRoomState, action) => {
    const { type, payload } = action;

    switch (type) {
        case ACTION_TYPE.GET_ROOMS: {
            return payload; // получили комнаты
        }
        default:
            return state;
    }
};
