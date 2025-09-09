import { Navigate, Route, Routes } from 'react-router-dom';
import { Header } from './components';
import {
    Home,
    Rooms,
    RoomDetail,
    Register,
    Login,
    Admin,
    MyBookings,
    NotFoundPage,
} from './pages';
import { PrivateRouting } from './pages/PrivateRouting';
import './App.css';
import styled from 'styled-components';
import { ROLE } from './constants';

const AppComponent = ({ className }) => {
    return (
        <div className={className}>
            <Header />
            <RoutesDiv>
                <Routes>
                    <Route path="/" element={<Home />} /> // Домашняя страница
                    <Route path="/rooms" element={<Rooms />} /> // Наши доступные номера
                    <Route path="/login" element={<Login />} /> // Войти в систему
                    <Route path="/register" element={<Register />} /> // Регистрация
                    <Route path="/room/:id" element={<RoomDetail />} /> //Детали номера
                    <Route
                        path="/my-bookings"
                        element={
                            <PrivateRouting requiredRoles={[ROLE.ADMIN, ROLE.USER]}>
                                <MyBookings />
                            </PrivateRouting>
                        }
                    />{' '}
                    // бронирования
                    <Route
                        path="/admin"
                        element={
                            <PrivateRouting requiredRoles={[ROLE.ADMIN]}>
                                <Admin />
                            </PrivateRouting>
                        }
                    />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </RoutesDiv>
        </div>
    );
};

export const App = styled(AppComponent)`
    display: flex;
    flex-direction: column;
`;

const RoutesDiv = styled.div`
    margin-top: 100px;
`;
