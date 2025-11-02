var eachelem = [];

function addelem() {
const input = document.querySelector(".search").value;
    if(input !== " " && input !== ""){
        
    eachelem.push({text: input, complete: false})
     localStorage.setItem('todo',JSON.stringify(eachelem));
      
     const elem = document.createElement('div');
     elem.classList.add('elem')
     const p = document.createElement('p');
     p.innerHTML = eachelem[eachelem.length-1].text;
     const line = document.createElement('div');
      line.classList.add('line');
          const line22 = document.createElement('div');
      line22.classList.add('line');
     const button1 = document.createElement('button');
     button1.classList.add('complete');
     button1.innerHTML = '✔';
     button1.setAttribute('onclick',`complete(${eachelem.length})`);
    
     const button2 = document.createElement('button');

     button2.classList.add('delete');
     button2.setAttribute('onclick',`delet(${eachelem.length})`);
     
     button2.innerHTML = '🗑️';

     elem.appendChild(p);
     elem.appendChild(line22);
     elem.appendChild(button1);
     elem.appendChild(line);
     elem.appendChild(button2);
      document.querySelector('.list').appendChild(elem);
    }
}

window.onload = () => {
    if (eachelem.length == 0 && JSON.parse(localStorage.getItem('todo'))) {

            for (let i = 0; i < JSON.parse(localStorage.getItem('todo')).length; i++) {
                eachelem.push(JSON.parse(localStorage.getItem('todo'))[i]);
            console.log(eachelem);
                
            }
           
            
        }
  var x = JSON.parse(localStorage.getItem('todo'))
    if(x){
    for (let i = 0; i < x.length; i++) {
      
            
     const elem = document.createElement('div');
     elem.classList.add('elem')
     const p = document.createElement('p');
     p.innerHTML = x[i].text;
     
     if (x[i].complete == true) {
        p.style.color = 'rgb(14, 172, 14)'
     }
     const line = document.createElement('div');
      line.classList.add('line');
          const line22 = document.createElement('div');
      line22.classList.add('line');
     const button1 = document.createElement('button');
     button1.classList.add('complete');
     button1.innerHTML = '✔';
     button1.setAttribute('onclick',`complete(${i})`);

     const button2 = document.createElement('button');

     button2.classList.add('delete');
     button2.setAttribute('onclick',`delet(${i})`);

     button2.innerHTML = '🗑️';

     elem.appendChild(p);
     elem.appendChild(line22);
     elem.appendChild(button1);
     elem.appendChild(line);
     elem.appendChild(button2);
      document.querySelector('.list').appendChild(elem);
    }
}
}

;

function delet(num) {
     eachelem.splice(num,1);
   
  var x = JSON.parse(localStorage.getItem('todo'))
  x.splice(num,1);
  localStorage.setItem('todo',JSON.stringify(x));

  const elemen = document.querySelectorAll('.elem');
  elemen.forEach((elem,index) => {
   if (index == num) {
    elem.remove();
   } 
  })

  
  const dele = document.querySelectorAll('.delete');
  dele.forEach((eleme,index) => {
       eleme.setAttribute('onclick',`delet(${index})`)
  })
}


function complete(num){

    console.log(num);
    
    const p = document.querySelectorAll('p');
    p.forEach((elem,index) => {
        if (index == num && eachelem[num].complete == false) {
            elem.style.color = 'rgb(14, 172, 14)';
        }else if (index == num && eachelem[num].complete == true) {
            
        
            elem.style.color = 'white';
        }
    })


    if (eachelem[num].complete == false) {
    eachelem[num].complete = true;
        
    }else{
    eachelem[num].complete = false;

    }


    var x = JSON.parse(localStorage.getItem('todo'))

    if (x[num].complete== false) {
        x[num].complete = true
    }else{
        x[num].complete = false
    }
  
  localStorage.setItem('todo',JSON.stringify(x));


}