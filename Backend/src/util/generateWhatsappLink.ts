export const generateWhatsAppLink = (
    phone: string,
    producerName: string
): string | null => {

    let number = phone.replace(/\D/g, '');

    if (number.length === 10 || number.length === 11) {
        number = '55' + number;
    }

    if (!/^55\d{10,11}$/.test(number)) {
        return null;
    }

    const message =
        `Olá, ${producerName}! Vi seu anúncio na Rede Camarão e gostaria de mais informações.`;

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};