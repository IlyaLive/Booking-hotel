import { getRoom } from '../../actions';

export const getRooms = () => async dispatch => {
    try {
        const response = await fetch('http://localhost:3001/rooms');
        const rooms = await response.json();
        dispatch(getRoom(rooms));
    } catch (error) {
        console.log(error);
    }
};
