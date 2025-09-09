import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import styled, { keyframes } from 'styled-components';
import { server } from '../bff';
import { setUser } from '../actions';
import { useDispatch, useSelector } from 'react-redux';
import { selectUserRole } from '../selectors';
import { ROLE } from '../constants';
import { ErrorBlock } from '../components';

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

const regFormSchema = yup.object().shape({
    login: yup
        .string()
        .required('Заполните логин.')
        .matches(/^\w+$/, 'Неверный формат логина! Допускаются только буквы и цифры.')
        .min(3, 'Неверный формат логина! Минимум 3 символа.')
        .max(15, 'Неверный формат логина! Максимум 15 символов.'),
    name: yup.string().required('Заполните Имя.'),
    surname: yup.string().required('Запоните Фамилию'),
    password: yup
        .string()
        .required('Заполните пароль')
        .matches(
            /[\w#%]+$/,
            'Неверный формат пароля! Допускаются буквы, цифры и символы # %',
        )
        .min(6, 'Неверный формат пароля! Минимум 6 символов.')
        .max(30, 'Неверный формат пароля! Максимум 30 символов.'),
    passcheck: yup
        .string()
        .required('Заполните повтор пароля')
        .oneOf([yup.ref('password'), null], 'Пароли не совпадают'),
});

const RegisterContainer = ({ className }) => {
    const dispatch = useDispatch();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            login: '',
            name: '',
            surname: '',
            password: '',
            passcheck: '',
        },
        resolver: yupResolver(regFormSchema),
    });

    const [serverError, setServerError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const roleId = useSelector(selectUserRole);

    const onSubmit = ({ login, name, surname, password }) => {
        setIsLoading(true);
        setServerError(null);

        server
            .register(login, name, surname, password)
            .then(({ error, res }) => {
                setIsLoading(false);
                if (error) {
                    setServerError(`Ошибка запроса: ${error}`);
                    return;
                }
                dispatch(setUser(res));
            })
            .catch(error => {
                setIsLoading(false);
                setServerError(`Ошибка: ${error.message}`);
            });
    };

    const formError =
        errors?.login?.message ||
        errors?.name?.message ||
        errors?.surname?.message ||
        errors?.password?.message ||
        errors?.passcheck?.message;
    const errorMessage = formError || serverError;

    if (roleId !== ROLE.GUEST) {
        return <Navigate to="/" />;
    }

    return (
        <div className={className}>
            <FormStyle onSubmit={handleSubmit(onSubmit)}>
                <H2>Регистрация</H2>
                <InputGroupStyle>
                    <InputStyle
                        type="text"
                        placeholder="Логин"
                        {...register('login')}
                        disabled={isLoading}
                    />
                    <InputStyle
                        type="text"
                        placeholder="Имя"
                        {...register('name')}
                        disabled={isLoading}
                    />
                    <InputStyle
                        type="text"
                        placeholder="Фамилия"
                        {...register('surname')}
                        disabled={isLoading}
                    />
                    <InputStyle
                        type="password"
                        placeholder="Пароль"
                        {...register('password')}
                        disabled={isLoading}
                    />
                    <InputStyle
                        type="password"
                        placeholder="Повторите пароль"
                        {...register('passcheck')}
                        disabled={isLoading}
                    />
                </InputGroupStyle>
                {errorMessage && <ErrorBlock>{errorMessage}</ErrorBlock>}
                <ButtonStyle type="submit" disabled={isLoading}>
                    {isLoading ? <Loader /> : 'Зарегистрироваться'}
                </ButtonStyle>
                <LinkStyle>
                    Есть аккаунт? <Link to="/login">Войти</Link>
                </LinkStyle>
            </FormStyle>
        </div>
    );
};

export const Register = styled(RegisterContainer)`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 500px;
    margin-top: 58px;
`;

export const FormStyle = styled.form`
    width: 400px;
    background-color: #fff;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    border: 1px solid #ddd;
`;

export const H2 = styled.h2`
    text-align: center;
    margin-bottom: 2rem;
    color: #2c3e50;
`;

export const ErrorStyle = styled.div`
    background-color: #ffecec;
    color: #e74c3c;
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 1rem;
    border: 1px solid #f5c6cb;
`;

export const InputGroupStyle = styled.div`
    margin-bottom: 1.5rem;
`;

export const InputStyle = styled.input`
    width: 100%;
    margin-bottom: 10px;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    box-sizing: border-box;

    &:disabled {
        background-color: #f5f5f5;
        cursor: not-allowed;
    }
`;

export const ButtonStyle = styled.button`
    width: 100%;
    background-color: ${props => (props.disabled ? '#95a5a6' : '#27ae60')};
    color: white;
    padding: 0.75rem;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    cursor: ${props => (props.disabled ? 'not-allowed' : 'pointer')};
    margin-bottom: 1rem;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 45px;

    &:hover {
        background-color: ${props => (props.disabled ? '#95a5a6' : '#219653')};
    }
`;

export const LinkStyle = styled.p`
    text-align: center;
    color: #7f8c8d;
`;
