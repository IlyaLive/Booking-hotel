import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectBookings } from '../selectors';
import { getBookings, getRooms } from '../bff/api';
import { ROLE } from '../constants';
import styled from 'styled-components';

export const Admin = () => {
    const dispatch = useDispatch();
    const bookings = useSelector(selectBookings);

    useEffect(() => {
        dispatch(getRooms());
        dispatch(getBookings());
    }, [dispatch]);

    return (
        <AdminContainer>
            <AdminHeader>
                <AdminTitle>Панель администратора</AdminTitle>
            </AdminHeader>

            <Section>
                <SectionTitle>Все бронирования</SectionTitle>
                <BookingsTable>
                    <TableHeader>
                        <TableHeaderCell>Номер</TableHeaderCell>
                        <TableHeaderCell>Пользователь</TableHeaderCell>
                        <TableHeaderCell>Заезд</TableHeaderCell>
                        <TableHeaderCell>Выезд</TableHeaderCell>
                        <TableHeaderCell>Гости</TableHeaderCell>
                        <TableHeaderCell>Сумма</TableHeaderCell>
                        <TableHeaderCell>Статус</TableHeaderCell>
                    </TableHeader>
                    <TableBody>
                        {bookings.map(booking => (
                            <TableRow key={booking.id}>
                                <TableCell>{booking.owner}</TableCell>
                                <TableCell>ID: {booking.userId}</TableCell>
                                <TableCell>
                                    {new Date(booking.checkIn).toLocaleDateString(
                                        'ru-RU',
                                    )}
                                </TableCell>
                                <TableCell>
                                    {new Date(booking.checkOut).toLocaleDateString(
                                        'ru-RU',
                                    )}
                                </TableCell>
                                <TableCell>{booking.guests}</TableCell>
                                <TableCell>
                                    <Price>{booking.totalPrice} руб.</Price>
                                </TableCell>
                                <TableCell>
                                    <StatusBadge $active={!booking.status}>
                                        {booking.status === false
                                            ? 'Активно'
                                            : 'Завершено'}
                                    </StatusBadge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </BookingsTable>
            </Section>
        </AdminContainer>
    );
};

const AdminContainer = styled.div`
    max-width: 1400px;
    margin: 0 auto;
    padding: 1.5rem;
    background: #f8f9fa;
    min-height: 100vh;
`;

const AdminHeader = styled.div`
    text-align: center;
    margin-bottom: 2rem;
    padding: 1.5rem;
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const AdminTitle = styled.h1`
    font-size: 1.8rem;
    color: #2c3e50;
    margin: 0;
    font-weight: 600;
`;

const Section = styled.section`
    margin-bottom: 2rem;
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
    font-size: 1.3rem;
    color: #2c3e50;
    margin-bottom: 1rem;
    padding-bottom: 0.8rem;
    border-bottom: 1px solid #ecf0f1;
    font-weight: 600;
`;

const BookingsTable = styled.div`
    width: 100%;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const TableHeader = styled.div`
    display: flex;
    background: #2c3e50;
    color: white;
    padding: 1rem;
`;

const TableHeaderCell = styled.div`
    flex: 1;
    font-weight: 600;
    text-align: center;
    padding: 0.4rem;
    font-size: 0.8rem;
    text-transform: uppercase;
`;

const TableBody = styled.div`
    background: white;
`;

const TableRow = styled.div`
    display: flex;
    border-bottom: 1px solid #ecf0f1;
    padding: 1rem;
    transition: background-color 0.2s ease;

    &:hover {
        background-color: #f8f9fa;
    }

    &:last-child {
        border-bottom: none;
    }
`;

const TableCell = styled.div`
    flex: 1;
    text-align: center;
    padding: 0.4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #2c3e50;
    font-size: 0.9rem;
`;

const Price = styled.span`
    font-weight: 600;
    color: #27ae60;
`;

const StatusBadge = styled.span`
    padding: 0.4rem 0.8rem;
    border-radius: 15px;
    font-size: 0.75rem;
    font-weight: 600;
    background: ${props => (props.$active ? '#4caf50' : '#95a5a6')};
    color: white;
`;
