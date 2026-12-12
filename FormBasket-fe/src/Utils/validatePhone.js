export default function validatePhone(phone) {
    const phonePattern = /^[6-9]\d{9}$/;

    return phonePattern.test(phone);
}