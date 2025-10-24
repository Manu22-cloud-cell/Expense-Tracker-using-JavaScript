document.addEventListener("DOMContentLoaded", initialize);

    // When the page get load display all users
function initialize() {
    const expenseList = JSON.parse(localStorage.getItem("expenseList")) || [];

    for (let i = 0; i < expenseList.length; i++){
        display(expenseList[i]);
    }
    sessionStorage.removeItem("editId");

    }
    function handleFormSubmit(event){
        event.preventDefault();

        const amount=event.target.amount.value;
        const description=event.target.description.value;
        const category=event.target.category.value;

        const expenseDetails={
            amount,description,category
        }
        const expenseList=JSON.parse(localStorage.getItem("expenseList"))||[];

        const editId=sessionStorage.getItem("editId")

        if(editId){
            update(expenseList,editId,expenseDetails)
        }
        else{
            add(expenseList,expenseDetails)
        }

        event.target.reset();

        localStorage.setItem("expenseList",JSON.stringify(expenseList));
    }

    function display(data){

        const ul=document.querySelector("ul")
        const li=document.createElement("li")
        li.className = 'list-group-item text-center text-muted';

        li.textContent="Rs." + data.amount +"--"+ data.description + '--' + data.category
        li.id=data.id;
        

        const deleteButton=document.createElement("button")
        deleteButton.textContent="Delete"
        deleteButton.addEventListener("click",() => deleteData(data.id,li))
        deleteButton.className="btn btn-danger btn-sm ms-2";
        li.appendChild(deleteButton);

        const editButton=document.createElement("button")
        editButton.textContent="Edit"
        editButton.addEventListener("click",() => editData(data))
        editButton.className="btn btn-danger btn-sm ms-2";
        li.appendChild(editButton)

        ul.appendChild(li)
    }

    function add(expenseList,expenseDetails){
        expenseDetails.id=Date.now();
        expenseList.push(expenseDetails);
        display(expenseDetails);
    }

    function deleteData(id,li){
        const expenseList=JSON.parse(localStorage.getItem("expenseList"))

        let updatedExpenseList=[];

        for(const expense of expenseList){
            if(expense.id != id){
                updatedExpenseList.push(expense);

            }
        }
        localStorage.setItem("expenseList",JSON.stringify(updatedExpenseList))
        li.remove();
    }
    function editData(data){
        const amountInput=document.querySelector('#amount')
        const descriptionInput=document.querySelector('#description')
        const categoryInput=document.querySelector('#category')

        amountInput.value=data.amount
        descriptionInput.value=data.description
        categoryInput.value=data.category

        sessionStorage.setItem("editId",data.id)

        const submitBtn=document.querySelector("button[type=submit]")
        submitBtn.textContent="Update";
    }

    function update(expenseList, editId, expenseDetails) {
    for (let i = 0; i < expenseList.length; i++){
        if (expenseList[i].id == editId) {
            expenseList[i].amount = expenseDetails.amount;
            expenseList[i].description = expenseDetails.description;
            expenseList[i].category = expenseDetails.category;
        }
    }
    const li = document.getElementById(editId);
    li.firstChild.textContent = expenseDetails.amount + " " + expenseDetails.description + " " + expenseDetails.category;

    sessionStorage.removeItem("editId");
    const submitBtn = document.querySelector("button[type=submit]");
    submitBtn.textContent = "Submit";

    }
