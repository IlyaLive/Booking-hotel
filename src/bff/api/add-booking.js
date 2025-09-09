import { bookRoom } from '../../actions';

export const addBooking = data => async dispatch => {
    try {
        const response = await fetch('http://localhost:3001/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        const room = await response.json();
        dispatch(bookRoom(room));
    } catch (error) {
        console.log(error);
    }
};
