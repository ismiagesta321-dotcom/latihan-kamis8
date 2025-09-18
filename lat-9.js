// //
const fs = require ('fs');
const readln=require ('readline');
const rl=readln.createInterface({

input : process.stdin,
output : process.stdout, 

});
//membuat folder data
const dirpath ='./data';
if (!fs.existsSync(dirpath)){
    fs.mkdirSync(dirpath);
}
//membuat file contacs.json jika belum ada
const datapath='./data/contacts.json';
if (!fs.existsSync(datapath)){
    fs.writeFileSync(datapath,'[]','utf-8');
}

rl.question ('Masukan Nama Anda : ',(nama)=>{
    rl.question('Masukan Usia :',(Usia)=>{
         rl.question('Masukan Hobby :',(Hobby)=>{

//console.log(`Terima Kasih ${nama}, sudah input ${nohp}`);
const contact={nama:nama,Usia:Usia,Hobby:Hobby};
    const file=fs.readFileSync('data/contacts.json','utf-8');
    const contacts=JSON.parse(file);
    contacts.push(contact);
//console.log(contacts);
fs.writeFileSync('data/contacts.json',JSON.stringify(contacts));
console.log('Terima Kasih');

rl.close();
    });
    });
    });