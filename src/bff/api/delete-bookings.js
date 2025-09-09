import { deleteBooking } from '../../actions';

export const deleteBookings = bookingId => async dispatch => {
    try {
        await fetch(`http://localhost:3001/bookings/${bookingId}`, {
            method: 'DELETE',
        });

        dispatch(deleteBooking(bookingId));
    } catch (error) {
        console.log(error);
    }
};
