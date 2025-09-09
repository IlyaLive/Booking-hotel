export const calculateTotalPrice = (checkIn, checkOut, price) => {
    if (!checkIn || !checkOut || !price) return 0;

    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);
    const nights = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));

    return nights > 0 ? nights * price : 0;
};
