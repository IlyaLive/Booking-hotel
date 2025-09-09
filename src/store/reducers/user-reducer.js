import { ACTION_TYPE } from '../../actions/action-types';
import { ROLE } from '../../constants';

const initialUserState = {
    id: null,
    login: null,
    name: null,
    surname: null,
    roleId: ROLE.GUEST,
    session: null,
};

export const userReducer = (state = initialUserState, action) => {
    const { type, payload } = action;
    switch (type) {
        case ACTION_TYPE.SET_USER: {
            return {
                ...state,
                ...payload,
            };
        }
        case ACTION_TYPE.LOGOUT: {
            return initialUserState;
        }
        default:
            return state;
    }
};
