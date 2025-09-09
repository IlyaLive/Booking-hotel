import { getBookingsAction } from '../../actions';

export const getBookings = () => async dispatch => {
    try {
        const response = await fetch('http://localhost:3001/bookings');
        const rooms = await response.json();
        dispatch(getBookingsAction(rooms));
    } catch (error) {
        console.log(error);
    }
};
