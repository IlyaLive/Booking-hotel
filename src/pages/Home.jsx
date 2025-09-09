import { useSelector } from 'react-redux';
import { selectUserName, selectUserRole } from '../selectors';
import { ROLE } from '../constants';
import styled from 'styled-components';

const HomeContainer = ({ className }) => {
    const roleId = useSelector(selectUserRole);
    const name = useSelector(selectUserName);

    return (
        <div className={className}>
            {roleId === ROLE.GUEST ? (
                <HeroStyle>
                    <TitleStyle>WeStay</TitleStyle>
                    <SubtitleStyle>
                        Найдите идеальный номер для вашего отдыха у нас
                    </SubtitleStyle>
                </HeroStyle>
            ) : (
                <HeroStyle>
                    <TitleStyle>{`Добро пожаловать на WeStay ${name}`} </TitleStyle>
                    <SubtitleStyle>Перейти к выбору номеров</SubtitleStyle>
                </HeroStyle>
            )}
        </div>
    );
};

export const Home = styled(HomeContainer)`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 763px;
`;

const HeroStyle = styled.div`
    text-align: center;
    padding: 4rem 0;
`;

const TitleStyle = styled.h1`
    font-size: 3rem;
    margin-bottom: 1rem;
    color: #2c3e50;
`;

const SubtitleStyle = styled.p`
    font-size: 1.2rem;
    color: #7f8c8d;
`;
