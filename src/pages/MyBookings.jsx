import { useDispatch, useSelector } from 'react-redux';
import styled, { keyframes } from 'styled-components';
import { selectBookings, selectUsers } from '../selectors';
import { useEffect, useState } from 'react';
import { getBookings, deleteBookings } from '../bff/api';

const MyBookingsContainer = ({ className }) => {
    const bookings = useSelector(selectBookings);
    const dispatch = useDispatch();
    const user = useSelector(selectUsers);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBookings = async () => {
            setIsLoading(true);
            setError(null);
            try {
                await dispatch(getBookings());
            } catch (err) {
                setError('Ошибка при загрузке бронирований');
                console.error('Ошибка загрузки:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchBookings();
    }, [dispatch]);

    const userBookings = bookings.filter(booking => booking.userId === user?.id);

    const handleDelete = async bookingId => {
        if (window.confirm('Вы уверены, что хотите отменить бронирование?')) {
            dispatch(deleteBookings(bookingId));
        }
    };

    if (!user) {
        return (
            <div className={className}>
                <div>Пожалуйста, войдите в систему</div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className={className}>
                <TitleStyle>Мои бронирования</TitleStyle>
                <LoaderContainer>
                    <Loader />
                </LoaderContainer>
            </div>
        );
    }

    if (error) {
        return (
            <div className={className}>
                <TitleStyle>Мои бронирования</TitleStyle>
                <ErrorMessage>{error}</ErrorMessage>
            </div>
        );
    }

    return (
        <div className={className}>
            <TitleStyle>Мои бронирования</TitleStyle>
            {userBookings.length === 0 ? (
                <EmptyStyle>У вас нет бронирований</EmptyStyle>
            ) : (
                <ListStyle>
                    {userBookings.map(booking => (
                        <BookingStyle key={booking.id}>
                            <BookingInfoStyle>
                                <RoomNameStyle>{booking.description}</RoomNameStyle>
                                <p>
                                    Заезд:{' '}
                                    {new Date(booking.checkIn).toLocaleDateString()}
                                </p>
                                <p>
                                    Выезд:{' '}
                                    {new Date(booking.checkOut).toLocaleDateString()}
                                </p>
                                <p>Гости: {booking.guests}</p>
                                <PriceStyle>Итого: {booking.totalPrice} руб.</PriceStyle>
                                <p>
                                    Статус:{' '}
                                    {booking.status === false
                                        ? 'Забронирован'
                                        : 'Свободен'}
                                </p>
                            </BookingInfoStyle>
                            <DeleteButtonStyle onClick={() => handleDelete(booking.id)}>
                                Отменить
                            </DeleteButtonStyle>
                        </BookingStyle>
                    ))}
                </ListStyle>
            )}
        </div>
    );
};

export const MyBookings = styled(MyBookingsContainer)`
    max-width: 1150px;
    margin: 0 auto;
    padding: 2rem 1rem;
    min-height: 400px;
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const LoaderContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 200px;
    width: 100%;
`;

const Loader = styled.div`
    border: 4px solid #f3f3f3;
    border-top: 4px solid #3498db;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    animation: ${spin} 1s linear infinite;
`;

const ErrorMessage = styled.div`
    color: #e74c3c;
    text-align: center;
    padding: 20px;
    background-color: #fdf2f2;
    border: 1px solid #e74c3c;
    border-radius: 4px;
    margin: 20px;
`;

const TitleStyle = styled.h1`
    text-align: center;
    margin-bottom: 2rem;
    color: #2c3e50;
`;

const EmptyStyle = styled.p`
    text-align: center;
    font-size: 1.2rem;
    color: #7f8c8d;
`;

const ListStyle = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const BookingStyle = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    background-color: #fff;
`;

const BookingInfoStyle = styled.div`
    flex: 1;
`;

const RoomNameStyle = styled.h3`
    margin: 0 0 1rem 0;
    color: #2c3e50;
`;

const PriceStyle = styled.p`
    font-weight: bold;
    color: #27ae60;
`;

const DeleteButtonStyle = styled.button`
    background-color: #e74c3c;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
        background-color: #c0392b;
    }
`;
