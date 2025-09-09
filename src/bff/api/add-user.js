export const addUser = async (regLogin, regName, regSurname, regPassword) => {
    try {
        const response = await fetch('http://localhost:3001/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                login: regLogin,
                name: regName,
                surname: regSurname,
                password: regPassword,
                role_id: 1,
            }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const createdUser = await response.json();
        return createdUser;
    } catch (error) {
        console.error('Error adding user:', error);
        throw error; // Пробрасываем ошибку для обработки в вызывающем коде
    }
};
