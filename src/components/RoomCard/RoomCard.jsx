import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { selectRooms } from '../../selectors';
import { useEffect, useState } from 'react';
import { getRooms } from '../../bff/api';

const RoomCardContainer = ({ className }) => {
    const dispatch = useDispatch();
    const rooms = useSelector(selectRooms);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRooms = async () => {
            setIsLoading(true);
            setError(null);
            try {
                await dispatch(getRooms());
            } catch (err) {
                setError('Ошибка при загрузке номеров');
                console.error('Ошибка загрузки:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRooms();
    }, [dispatch]);

    if (isLoading) {
        return (
            <LoaderContainer>
                <Loader />
            </LoaderContainer>
        );
    }

    if (error) {
        return (
            <div className={className}>
                <ErrorMessage>{error}</ErrorMessage>
            </div>
        );
    }

    if (rooms.length === 0) {
        return (
            <div className={className}>
                <NoRoomsMessage>Номера не найдены</NoRoomsMessage>
            </div>
        );
    }

    return (
        <div className={className}>
            {rooms.map(room => (
                <DivCardStyle key={room.id}>
                    <ImageAndTitle>
                        <ImageStyle src={room.image} alt={room.name} />
                        <TitleStyle>{room.name}</TitleStyle>
                    </ImageAndTitle>
                    <ContentStyle>
                        <DescriptionStyle>{room.description}</DescriptionStyle>
                        <DetailsStyle>
                            <span>Вместимость: {room.capacity} чел.</span>
                            <PriceStyle>{room.price} руб./ночь</PriceStyle>
                        </DetailsStyle>
                        <AmenitiesStyle>{room.amenities.join(', ')}</AmenitiesStyle>
                        <LinkStyle to={`/room/${room.id}`}>Подробнее</LinkStyle>
                    </ContentStyle>
                </DivCardStyle>
            ))}
        </div>
    );
};

export const RoomCard = styled(RoomCardContainer)`
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
    border-radius: 8px;
    overflow: hidden;
    width: 100%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    min-height: 300px;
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

const NoRoomsMessage = styled.div`
    color: #7f8c8d;
    text-align: center;
    padding: 20px;
    font-size: 1.1rem;
`;

const DivCardStyle = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border: 1px solid #ddd;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin: 0 10px;
    width: 370px;
    height: 500px;
`;

const ImageStyle = styled.img`
    width: 100%;
    height: 200px;
    object-fit: cover;
`;

const ContentStyle = styled.div`
    padding: 1rem;
`;

const TitleStyle = styled.h3`
    display: flex;
    justify-content: flex-start;
    margin: 0 10px;
`;

const DescriptionStyle = styled.p`
    color: #666;
    margin: 0 0 1rem 0;
`;

const DetailsStyle = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
`;

const AmenitiesStyle = styled.div`
    background-color: #ecf0f1;
    border-radius: 4px;
    font-size: 0.8rem;
    padding: 11px;
    margin-bottom: 8px;
    height: 50px;
`;

const LinkStyle = styled(Link)`
    display: inline-block;
    color: #fafafa;
    background-color: #3498db;
    padding: 0.5rem 1rem;
    text-decoration: none;
    border-radius: 4px;
    text-align: center;
`;

const PriceStyle = styled.span`
    font-weight: bold;
    color: #2c3e50;
`;

const ImageAndTitle = styled.div``;
