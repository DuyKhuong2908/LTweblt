import { formatVND, createSlug } from './utils/format.js';

const sampleBook = {
title: 'Lập trình Node.js cơ bản',
price: 120000,
};

console.log('Node.js:', process.version);
console.log('V8 :', process.versions.v8);
console.log('Slug :', createSlug(sampleBook.title));
console.log('Giá :', formatVND(sampleBook.price));