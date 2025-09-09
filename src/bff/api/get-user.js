export const getUser = async loginToFind => {
    try {
        const response = await fetch(`http://localhost:3001/users?login=${loginToFind}`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const loadedData = await response.json();
        const [loadedUser] = loadedData;

        return loadedUser;
    } catch (error) {
        console.error('Error fetching user:', error);
        throw error; // Пробрасываем ошибку дальше
    }
};
