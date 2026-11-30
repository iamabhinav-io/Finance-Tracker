
const description=document.getElementById("description");
const transaction_type=document.getElementById("transaction-type");
const amount=document.getElementById("amount");



function addAmount(){
    const table=document.getElementById("myTable");

    var  tr=document.createElement("tr");
    var  td1=document.createElement("td");
    var  td2=document.createElement("td");
    var  td3=document.createElement("td");

    td1.textContent=description.value;
    const typeval=transaction_type.value;
    if(typeval==="expense"){
        td2.textContent=amount.value;
        td3.textContent=0;
    }else{
        td3.textContent=amount.value;
        td2.textContent=0;
    }
    tr.appendChild(td1)
    tr.appendChild(td2)
    tr.appendChild(td3)

    table.appendChild(tr);
}