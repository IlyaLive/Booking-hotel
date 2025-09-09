// pages/NotFound.js
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const NotFoundPageContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="not-found-container">
                <h1>404</h1>
                <h2>Страница не найдена</h2>
                <p>Извините, запрашиваемая страница не существует.</p>
                <Link to="/" className="home-link">
                    Вернуться на главную
                </Link>
            </div>
        </div>
    );
};

export const NotFoundPage = styled(NotFoundPageContainer)`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 60vh;
    text-align: center;

    .not-found-container {
        max-width: 500px;
        padding: 40px;
        border-radius: 10px;
        background: #f8f9fa;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    h1 {
        font-size: 120px;
        margin: 0;
        color: #dc3545;
        font-weight: bold;
    }

    h2 {
        font-size: 32px;
        margin: 10px 0;
        color: #333;
    }

    p {
        font-size: 18px;
        color: #666;
        margin-bottom: 30px;
    }

    .home-link {
        display: inline-block;
        padding: 12px 30px;
        background: #007bff;
        color: white;
        text-decoration: none;
        border-radius: 5px;
        font-weight: bold;
        transition: background 0.3s;

        &:hover {
            background: #0056b3;
        }
    }
`;
