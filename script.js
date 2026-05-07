
    const items = []
    let editindex = null
    const toDoForm = document.getElementById("toDoForm")
    toDoForm.addEventListener("submit",(e)=> {
        e.preventDefault()
        const toDoInput = document.getElementById("toDoInput").value
        items.push({toDoInput:toDoInput,status:`<td>
                        <div id="" class="border border-red-500 text-center px-3 py-2 rounded-xl">Pending</div>
                    </td>`})
        console.log(items);
        displayItems()
    })

    const displayItems = () => {
        tableBody.innerHTML = ""
         items.forEach((i,index) => {
            tableBody.innerHTML += `<tr>
                    <td class="text-center">${index + 1}</td>
                    <td id="row${index}" class="text-center">${i.toDoInput}</td>
                    ${i.status}
                    <td class="flex justify-center gap-3 px-1">
                        <button onclick="completeTask(${index})" class="bg-green-500 rounded-xl px-3 py-2 text-white">Complete</button>
                        <button onclick="editTask(${index})" class="bg-yellow-500 rounded-xl px-3 py-2 text-white">Edit</button>
                        <button onclick="removeItem(${index})" class="bg-red-500 rounded-xl px-3 py-2 text-white">Remove</button>
                    </td>
                </tr>`
         })
    }
    const inputReset = () => {
        document.getElementById("toDoInput").value = ''
    }

    const completeTask = (index) => {
        items[index].status = `<td>
                        <div id="taskStatus" class="border border-green-500 text-center px-3 py-2 rounded-xl">Complete</div>
                    </td>`
        displayItems()
    }

    const editTask = (index) => {
        targetRow = document.getElementById(`row${index}`)
        targetRow.innerHTML = `<td>
                    <form id="editForm" action="">
                        <input id='editFormVal' type="text" class="border-1 px-3 py-2 rounded-xl" >
                        <button class=' bg-green-500 text-center px-3 py-2 rounded-xl'>OK</button>
                        <span onclick="cancelEdit(${index})" class=' bg-orange-500 text-center px-3 py-2 rounded-xl'>Cancel</span>
                    </form>
                </td>`
        editForm = document.getElementById('editForm')
        
        editForm.addEventListener('submit',(e) => {
            e.preventDefault()
            editFormVal = document.getElementById('editFormVal').value
            items[index].toDoInput = editFormVal
            displayItems()
        })
    }

    const cancelEdit = (index) => {
        targetRow.innerHTML = `<td id="row${index}" class="text-center">${items[index].toDoInput}</td>`
    }

    const removeItem = (index) => {
        if(confirm(`Are you sure? This action cannot be reversed`)){
            items.splice(index,1)
            displayItems()
        }
    }