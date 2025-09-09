import styled from 'styled-components';
import { RoomCard } from '../components';

const RoomsContainer = ({ className }) => {
    return (
        <div className={className}>
            <Header>
                <H1>Наши номера</H1>
            </Header>
            <RoomCard />
        </div>
    );
};

export const Rooms = styled(RoomsContainer)`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
`;

const H1 = styled.h1`
    text-align: center;
    margin: 40px;
    color: #2c3e50;
`;

const Header = styled.div`
    display: flex;
    justify-content: center;
    width: 1188px;
    align-items: center;

    & button {
        padding: 10px 20px;
        background-color: #3498db;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 16px;
        // margin-right: 350px;

        &:hover {
            background-color: #2980b9;
        }
    }
`;
