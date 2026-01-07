export function validDateString(dateString) {
    for (let i = 0; i < dateString.length; i++) {
        if (i <= 3 || (i >= 5 && i <= 6) || (i >= 8 && i <= 9))
            if (isNaN(dateString[i]))
                return false;
        if (i === 4 || i === 7)
            if (dateString[i] !== '-')
                return false;
    }
    return true;
}

// export function isValidDate(stringDate) {
//     const regex = /^\d{4}-\d{2}-\d{2}$/;
//     return regex.test(stringDate);
// }