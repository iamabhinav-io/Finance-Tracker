
const description = document.getElementById("description");
const transaction_type = document.getElementById("transaction-type");
const amount = document.getElementById("amount");

const btn = document.getElementById("btn")

btn.addEventListener("click", addAmount);

const deletebtn = document.getElementById("delete")
let rowBeingEdited = null;

function addAmount() {
    if (description.value != "" && amount.value > 0) {
        if (rowBeingEdited) {
            
            const cells = rowBeingEdited.children;
            cells[0].textContent=description.value;
            if (transaction_type.value === "expense") {
                cells[1].textContent = amount.value;
                cells[2].textContent = 0;
            } else {
                cells[2].textContent = amount.value;
                cells[1].textContent = 0;
            }

            document.getElementById("myForm").reset();
            rowBeingEdited = null;
            return;
        }

        const table = document.getElementById("myTable");

        var tr = document.createElement("tr");
        tr.className = "row";
        var td1 = document.createElement("td");
        var td2 = document.createElement("td");
        var td3 = document.createElement("td");
        var td4 = document.createElement("td");

        var dlebtn = document.createElement("button");
        dlebtn.textContent = "Delete";
        dlebtn.onclick = () => {
            tr.remove();
        };

        var upbtn = document.createElement("button");
        upbtn.onclick = () => {
            description.value = td1.textContent;
            if (td2.textContent > 0) {

                transaction_type.value = "expense"
                amount.value = td2.textContent;
            } else {
                transaction_type.value = "income"
                amount.value = td3.textContent;
            }
            rowBeingEdited = tr;
        }

        upbtn.textContent = "Update";

        dlebtn.className = "delete";
        upbtn.className = "update";

        td4.appendChild(upbtn);
        td4.appendChild(dlebtn);

        td1.textContent = description.value;
        const typeval = transaction_type.value;
        if (typeval === "expense") {
            td2.textContent = amount.value;
            td3.textContent = 0;
        } else {
            td3.textContent = amount.value;
            td2.textContent = 0;
        }
        tr.appendChild(td1)
        tr.appendChild(td2)
        tr.appendChild(td3)
        tr.appendChild(td4)

        table.appendChild(tr);
        const myForm = document.getElementById("myForm")
        myForm.reset();


    } else {
        alert("Enter Correct values")
    }
}

function deletfn() {

}

