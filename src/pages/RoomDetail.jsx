import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { addBooking } from '../bff/api';
import { selectBookings, selectRooms, selectUserId, selectUserName } from '../selectors';
import { calculateTotalPrice } from '../utils';
import styled, { keyframes } from 'styled-components';

const RoomDetailContainer = ({ className }) => {
    const dispatch = useDispatch();
    const userId = useSelector(selectUserId);
    const params = useParams();
    const rooms = useSelector(selectRooms);
    const userName = useSelector(selectUserName);
    const bookings = useSelector(selectBookings);
    const [occupied, setOccupied] = useState(false);
    const [price, setPrice] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [bookingError, setBookingError] = useState(null);
    const [dateConflictError, setDateConflictError] = useState(null);
    const [bookingSuccess, setBookingSuccess] = useState(false);

    const selectedRoom = rooms.find(
        room => room.id === parseInt(params.id) || room.id === params.id,
    );

    const {
        handleSubmit,
        register,
        formState: { errors },
        watch,
        reset,
    } = useForm({
        defaultValues: {
            roomId: params.id,
            userId: userId,
            owner: '',
            description: '',
            checkIn: '',
            checkOut: '',
            guests: 1,
            totalPrice: 0,
            status: occupied,
        },
    });

    useEffect(() => {
        if (selectedRoom) {
            setPrice(selectedRoom.price);
        }
    }, [selectedRoom]);

    const checkIn = watch('checkIn');
    const checkOut = watch('checkOut');

    if (!selectedRoom) {
        return (
            <div className={className}>
                <NotFound>
                    <h2>Комната не найдена</h2>
                </NotFound>
            </div>
        );
    }

    const findBook = bookings.filter(book => book.roomId === selectedRoom.id);
    const bookDate = findBook.map(({ checkIn, checkOut }) => ({ checkIn, checkOut }));

    // Функция проверки пересечения дат
    const isDateRangeOccupied = (checkIn, checkOut) => {
        if (!checkIn || !checkOut) return false;

        const newCheckIn = new Date(checkIn);
        const newCheckOut = new Date(checkOut);

        // Проверяем, что дата выезда после даты заезда
        if (newCheckOut <= newCheckIn) return false;

        return bookDate.some(
            ({ checkIn: existingCheckIn, checkOut: existingCheckOut }) => {
                const existingStart = new Date(existingCheckIn);
                const existingEnd = new Date(existingCheckOut);

                // Проверяем пересечение дат
                return (
                    (newCheckIn >= existingStart && newCheckIn < existingEnd) ||
                    (newCheckOut > existingStart && newCheckOut <= existingEnd) ||
                    (newCheckIn <= existingStart && newCheckOut >= existingEnd)
                );
            },
        );
    };

    // Проверка в реальном времени
    useEffect(() => {
        if (checkIn && checkOut) {
            const checkInDate = new Date(checkIn);
            const checkOutDate = new Date(checkOut);

            // Проверяем, что дата выезда после даты заезда
            if (checkOutDate <= checkInDate) {
                setDateConflictError('Дата выезда должна быть после даты заезда');
                return;
            }

            if (isDateRangeOccupied(checkIn, checkOut)) {
                setDateConflictError(
                    'На выбранные даты уже есть бронирование. Пожалуйста, выберите другие даты.',
                );
            } else {
                setDateConflictError(null);
            }
        } else {
            setDateConflictError(null);
        }
    }, [checkIn, checkOut, bookDate]);

    const onSubmit = async data => {
        setIsLoading(true);
        setBookingError(null);
        setDateConflictError(null);
        setBookingSuccess(false);

        // Проверяем пересечение дат
        if (isDateRangeOccupied(data.checkIn, data.checkOut)) {
            setDateConflictError(
                'На выбранные даты уже есть бронирование. Пожалуйста, выберите другие даты.',
            );
            setIsLoading(false);
            return;
        }

        try {
            const finalData = {
                ...data,
                owner: userName,
                totalPrice: calculateTotalPrice(data.checkIn, data.checkOut, price),
                status: true,
                description: selectedRoom.description,
            };

            await dispatch(addBooking(finalData));

            setBookingSuccess(true);
            setOccupied(true);
            reset();
        } catch (err) {
            setBookingError('Ошибка при бронировании. Попробуйте еще раз.');
            console.error('Ошибка бронирования:', err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={className}>
            <RoomCard>
                <RoomImageContainer>
                    <RoomImage src={selectedRoom.image} alt={selectedRoom.description} />
                </RoomImageContainer>
                <RoomInfo>
                    <div>
                        <RoomTitle>{selectedRoom.description}</RoomTitle>
                        <RoomDescription>Описание номера</RoomDescription>

                        <RoomDetails>
                            <DetailItem>
                                <strong>Цена:</strong> {selectedRoom.price} руб./ночь
                            </DetailItem>
                            <DetailItem>
                                <strong>Вместимость:</strong> {selectedRoom.capacity}{' '}
                                человек
                            </DetailItem>
                            <DetailItem>
                                <strong>Удобства:</strong> {selectedRoom.conveniences}
                            </DetailItem>
                            {checkIn && checkOut && (
                                <DetailItem className="total-price">
                                    <strong>
                                        Общая стоимость:{' '}
                                        {calculateTotalPrice(checkIn, checkOut, price)}{' '}
                                        руб.
                                    </strong>
                                </DetailItem>
                            )}
                        </RoomDetails>
                    </div>
                    <div>
                        <BookingForm onSubmit={handleSubmit(onSubmit)}>
                            <FormTitle>Забронировать номер</FormTitle>

                            {bookingSuccess && (
                                <SuccessMessage>
                                    Номер успешно забронирован!
                                </SuccessMessage>
                            )}

                            {bookingError && (
                                <ErrorMessage
                                    style={{ display: 'block', marginBottom: '15px' }}
                                >
                                    {bookingError}
                                </ErrorMessage>
                            )}

                            {dateConflictError && (
                                <ErrorMessage
                                    style={{ display: 'block', marginBottom: '15px' }}
                                >
                                    {dateConflictError}
                                </ErrorMessage>
                            )}

                            <InputGroup>
                                <Label>Заезд:</Label>
                                <Input
                                    type="date"
                                    {...register('checkIn', {
                                        required: 'Дата заезда обязательна',
                                    })}
                                    disabled={isLoading || occupied}
                                />
                                {errors.checkIn && (
                                    <ErrorMessage>{errors.checkIn.message}</ErrorMessage>
                                )}
                            </InputGroup>
                            <InputGroup>
                                <Label>Выезд:</Label>
                                <Input
                                    type="date"
                                    {...register('checkOut', {
                                        required: 'Дата выезда обязательна',
                                        validate: value => {
                                            if (checkIn && value <= checkIn) {
                                                return 'Дата выезда должна быть после даты заезда';
                                            }
                                            return true;
                                        },
                                    })}
                                    disabled={isLoading || occupied}
                                />
                                {errors.checkOut && (
                                    <ErrorMessage>{errors.checkOut.message}</ErrorMessage>
                                )}
                            </InputGroup>
                            <InputGroup>
                                <Label>Гости:</Label>
                                <Input
                                    type="number"
                                    min="1"
                                    max={selectedRoom.capacity}
                                    {...register('guests', {
                                        required: 'Укажите количество гостей',
                                        min: { value: 1, message: 'Минимум 1 гость' },
                                        max: {
                                            value: selectedRoom.capacity,
                                            message: `Максимум ${selectedRoom.capacity} гостей`,
                                        },
                                    })}
                                    disabled={isLoading || occupied}
                                />
                                {errors.guests && (
                                    <ErrorMessage>{errors.guests.message}</ErrorMessage>
                                )}
                            </InputGroup>

                            {isLoading ? (
                                <LoaderContainer>
                                    <Loader />
                                </LoaderContainer>
                            ) : (
                                <BookButton
                                    type="submit"
                                    disabled={occupied || isLoading || dateConflictError}
                                >
                                    {occupied ? 'Забронировано' : 'Забронировать'}
                                </BookButton>
                            )}
                        </BookingForm>
                    </div>
                </RoomInfo>
            </RoomCard>
        </div>
    );
};

// Стили остаются без изменений

export const RoomDetail = styled(RoomDetailContainer)`
    margin: 30px auto;
    padding: 0 20px;
    max-width: 1200px;
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Loader = styled.div`
    border: 3px solid #f3f3f3;
    border-top: 3px solid #27ae60;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    animation: ${spin} 1s linear infinite;
    margin: 0 auto;
`;

const LoaderContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
`;

const ErrorMessage = styled.span`
    color: #e74c3c;
    font-size: 0.9rem;
`;

const SuccessMessage = styled.div`
    color: #27ae60;
    background-color: #f0fff4;
    padding: 15px;
    border-radius: 4px;
    border: 1px solid #c6f6d5;
    margin-bottom: 20px;
    text-align: center;
`;

const NotFound = styled.div`
    text-align: center;
    padding: 2rem;
`;

const RoomCard = styled.div`
    display: flex;
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    overflow: hidden;

    @media (max-width: 900px) {
        flex-direction: column;
    }
`;

const RoomImageContainer = styled.div`
    flex: 0 0 45%;
    padding: 20px;

    @media (max-width: 900px) {
        padding: 15px 15px 0;
    }
`;

const RoomImage = styled.img`
    width: 100%;
    margin-top: 20px;
    height: 400px;
    object-fit: cover;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
`;

const RoomInfo = styled.div`
    flex: 0 0 55%;
    padding: 30px;
    display: flex;
    flex-direction: column;
    gap: 20px;

    @media (max-width: 900px) {
        padding: 20px;
    }
`;

const RoomTitle = styled.h1`
    font-size: 2rem;
    color: #2c3e50;
    margin: 0;
`;

const RoomDescription = styled.p`
    font-size: 1.1rem;
    line-height: 1.6;
    color: #7f8c8d;
    margin: 0;
`;

const RoomDetails = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

const DetailItem = styled.div`
    font-size: 1.05rem;

    &.total-price {
        color: #0da520;
    }
`;

const BookingForm = styled.form`
    background: #f8f9fa;
    padding: 25px;
    border-radius: 8px;
    border: 1px solid #e9ecef;
`;

const FormTitle = styled.h3`
    margin: 0 0 20px 0;
    color: #2c3e50;
`;

const InputGroup = styled.div`
    margin-bottom: 18px;
    display: flex;
    flex-direction: column;
    gap: 6px;
`;

const Label = styled.label`
    font-weight: 600;
    color: #2c3e50;
`;

const Input = styled.input`
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;

    &:disabled {
        background-color: #f5f5f5;
        cursor: not-allowed;
    }
`;

const BookButton = styled.button`
    background: #27ae60;
    color: white;
    padding: 12px 20px;
    border: none;
    border-radius: 4px;
    font-size: 1.05rem;
    cursor: pointer;
    width: 100%;
    transition: background 0.2s;

    &:hover {
        background: #219653;
    }

    &:disabled {
        background: #bdc3c7;
        cursor: not-allowed;
    }
`;
