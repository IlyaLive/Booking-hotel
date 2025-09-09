import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { selectUserName, selectUserRole, selectUserSession } from '../../selectors';
import { ROLE } from '../../constants';
import { logout } from '../../actions';
import styled from 'styled-components';

const HeaderContainer = ({ className }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const name = useSelector(selectUserName);
    const roleId = useSelector(selectUserRole);
    const session = useSelector(selectUserSession);

    const onClickLogout = () => {
        dispatch(logout(session));
        navigate('/', { replace: true });

        setTimeout(() => {
            window.history.pushState(null, '', window.location.href);
            window.onpopstate = function () {
                window.history.go(1);
            };
        }, 100);
    };

    return (
        <div className={className}>
            <ContainerStyle>
                <LogoStyle to="/">WeStay</LogoStyle>
                {roleId === ROLE.GUEST ? (
                    <NavStyle>
                        <AuthLinkStyle to="/login">Войти</AuthLinkStyle>
                        <AuthLinkStyle to="/register">Регистрация</AuthLinkStyle>
                    </NavStyle>
                ) : (
                    <NavStyle>
                        {roleId === ROLE.ADMIN && (
                            <NavLinkStyle to="/admin">Панель администратора</NavLinkStyle>
                        )}
                        <NavLinkStyle to="/my-bookings">Мои бронирования</NavLinkStyle>
                        <NavLinkStyle to="/rooms">Номера</NavLinkStyle>
                        <UserInfo>{name}</UserInfo>
                        <LogoutButton onClick={onClickLogout}>Выйти</LogoutButton>
                    </NavStyle>
                )}
            </ContainerStyle>
        </div>
    );
};

export const Header = styled(HeaderContainer)`
    display: flex;
    align-items: center;
    background: linear-gradient(
        180deg,
        rgb(220 210 160) 0%,
        rgb(202 194 150) 50%,
        rgb(180 170 130) 100%
    );
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    padding: 1rem 0;
    color: white;
    height: 100px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    z-index: 1000;
`;

const ContainerStyle = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 1rem;
    width: 100%;
`;

const LogoStyle = styled(Link)`
    font-size: 40px;
    font-weight: bold;
    color: white;
    text-decoration: none;
    font-family: 'Arial', sans-serif;
`;

const AuthLinkStyle = styled(Link)`
    font-size: 18px;
    font-weight: 500;
    color: white;
    text-decoration: none;
    padding: 0.5rem 1rem;
    transition: opacity 0.3s ease;

    &:hover {
        opacity: 0.8;
    }
`;

const NavLinkStyle = styled(Link)`
    font-size: 16px;
    font-weight: 500;
    color: white;
    text-decoration: none;
    padding: 0.5rem;
    transition: opacity 0.3s ease;

    &:hover {
        opacity: 0.8;
    }
`;

const NavStyle = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
`;

const LogoutButton = styled.button`
    background: rgba(255, 255, 255, 0.2);
    border: 1px solid white;
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
        background: rgba(255, 255, 255, 0.3);
    }
`;

const UserInfo = styled.span`
    font-size: 16px;
    font-weight: 500;
    color: black;
    padding: 0 0.5rem;
`;
