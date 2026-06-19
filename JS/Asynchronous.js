const fs=require('fs')
console.log('hi')
fs.readFile('file1.txt','utf-8',(data,err)=>{
if(data){
    console.log(data)
}
else{
    console.log(err)
}
})
console.log('welcome to js learning')