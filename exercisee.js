const PromptSync = require('prompt-sync')

const prompt = require('prompt-sync')({ sigint: true })

let namaBarang = prompt('Nama barang yang anda beli: ')

let hargaBarang = prompt('Harga barang yang anda beli: ')
 
let pilihanMember = prompt('Apakah anda member? (1 = Member, 0 = Bukan Member : ')

const taxRate = 0.5
const discountRate = 0.15

const discountAmount = hargaBarang * taxRate * pilihanMember

const taxAmount = hargaBarang * taxRate

const finalTotal = hargaBarang + taxRate - discountAmount

let receipt = 
'\nRECEIPT ' + '\n' + 
'Nama Barang: ' + namaBarang + '\nHarga Barang: ' + hargaBarang + '\npajak: ' + taxAmount + '\nDiscount: ' + discountAmount + '\n' + '\nTotal: ' + finalTotal + '\n'

if (pilihanMember == '1') {
    receipt += '\nDiscount Member Applied'
} else {
    receipt += '\nGabung Menjadi Member Kita Untuk Rasakan Banyak Discount'
}

console.log(receipt)

