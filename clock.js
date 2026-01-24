// takeaway project 
// console.log(date);
// const hr = date.getHours();
// console.log(hr);
// const min = date.getMinutes();
// console.log(min);
// const sec = date.getSeconds();
// console.log(sec);
setInterval(() => {
   const date = new Date();
   const hr = document.getElementById('hr')
   const min = document.getElementById('min')
   const sec = document.getElementById('sec')
   hr.innerHTML = date.getHours() + ':';
   if (date.getHours() < 10) {
      hr.innerHTML = "0" + date.getHours();
   }
   min.innerHTML = date.getMinutes() + ':';
   if (date.getMinutes() < 10) {
      min.innerHTML = "0" + date.getMinutes();
   }
   sec.innerHTML = date.getSeconds();
   if (date.getSeconds() < 10) {
      sec.innerHTML = "0" + date.getSeconds();
   }


}, 1000);


// date.maps((time)=>{
//    const tr=document.createElement('tr')
//    tr.innerHTML=`
//    <td>${time.date}</td>
//    <td>${time.hour}</td>
//    <td>${time.minutes}</td>
//    <td>${time.seconds}</td>`

//   table.appendChild(tr)

// })
// setTimeout(() => {
//    console.log("Hani mohamud");
// }, 3000)
// setInterval(() => {
//    console.log("Abdilatif mohamud");
// }, 1000)




