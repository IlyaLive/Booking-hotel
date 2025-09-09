export const getUsers = async () => {
    try {
        const response = await fetch('http://localhost:3001/users');

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const loadedData = await response.json();
        return loadedData;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error; // Важно: пробрасываем ошибку дальше
    }
};
