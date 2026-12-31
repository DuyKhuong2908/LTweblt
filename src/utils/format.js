export function formatVND(amount) {
return new Intl.NumberFormat('vi-VN', {
style: 'currency',
currency: 'VND',
}).format(amount);
}

export function createSlug(text) {
return text.toLowerCase()
.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
.replace(/đ/g, 'd').trim().replace(/\s+/g, '-');
}