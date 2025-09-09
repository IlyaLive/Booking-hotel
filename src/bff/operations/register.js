import { getUser, addUser } from '../api';
import { sessions } from '../sessions';

export const register = async (regLogin, regName, regSurname, regPassword) => {
    const existedUser = await getUser(regLogin);

    if (existedUser) {
        return {
            error: 'Такой логин уже занят',
            res: null,
        };
    }

    const user = await addUser(regLogin, regName, regSurname, regPassword);

    return {
        error: null,
        res: {
            id: user.id,
            login: user.login,
            name: user.name,
            surname: user.surname,
            roleId: user.role_id,
            session: sessions.create(user),
        },
    };
};
