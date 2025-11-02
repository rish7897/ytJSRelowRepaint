// code 1
let t1 = performance.now();
for(let i = 1; i <= 100; i++){
    let ele = document.createElement('p');
    ele.textContent = "this is para" + i;
    document.body.appendChild(ele);
}
let t2 = performance.now();
console.log(t2 - t1);

// code 2
let t3 = performance.now();
let mydiv = document.createElement('div');
for(let i = 1; i <= 100; i++){
    let para = document.createElement('p');
    para.textContent = "this is para " + i;
    mydiv.appendChild(para);
}
document.body.appendChild(mydiv);
let t4 = performance.now()
console.log(t4 - t3);

// best code
// document fragement
let t5 = performance.now()
let fragement = document.createDocumentFragment();
for(let i = 1; i <= 100; i++){
    let para = document.createElement('p');
    para.textContent = "this is para " + i;
    fragement.appendChild(para);
}
document.body.appendChild(fragement);
let t6 = performance.now()
console.log(t6 - t5);