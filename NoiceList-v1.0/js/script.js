var noiceList = []
var entry = {}
var notes = {}
var entryList = []
var notesList = []
var selectedEntry = {}

function openForm(){
  $("#form").addClass("showing")
  $("#overlay1").addClass("showing")

  $("#addBtn").removeClass("d-none")
  $("#saveBtn").addClass("d-none")
  $("#exitBtn").removeClass("d-none")
  $("#deleteBtn").addClass("d-none")
}

function exitForm(){
  $("#form").removeClass("showing")
  $("#overlay1").removeClass("showing")

  $("#refID").html("*****")
  $("#name").val("")
  $("#date").val("")
  $("#gift").val("")
  $("#urlInput").val("")
  $("#from").val("")
  $("#cost").val("")
  $("#check").val("")
  $("#address").val("")

  $("#purchasedCount").prop('checked',false)
  $("#wrappedCount").prop('checked',false)
  $("#sentCount").prop('checked',false)
  $("#stockingCount").prop('checked',false)
}

function openNotes(){
  $("#notes").addClass("showing")
  $("#overlay1").addClass("showing")
}
function noNotes(){
  $("#notes").removeClass("showing")
  $("#overlay1").removeClass("showing")
}

function openAdd(){
  $("#addModal").addClass("showing")
  $("#overlay2").addClass("showing")
}

function noAdd(){
  $("#addModal").removeClass("showing")
  $("#overlay2").removeClass("showing")
}

function openSave(){
  $("#saveModal").addClass("showing")
  $("#overlay2").addClass("showing")
}

function noSave(){
  $("#saveModal").removeClass("showing")
  $("#overlay2").removeClass("showing")
}

function openEdit(){
  $("#form").addClass("showing")
  $("#overlay1").addClass("showing")

  $("#addBtn").addClass("d-none")
  $("#saveBtn").removeClass("d-none")
  $("#exitBtn").removeClass("d-none")
  $("#deleteBtn").removeClass("d-none")
}

function openDelete(){
  $("#deleteModal").addClass("showing")
  $("#overlay2").addClass("showing")
}

function noDelete(){
  $("#deleteModal").removeClass("showing")
  $("#overlay2").removeClass("showing")
}

function goToLink(){
  const url = document.getElementById('urlInput').value;
  if (url) {
    window.open(url,'_blank');
  } else {
    alert("Please enter a URL");
  }
}

function lightMode(){
  $("body").addClass("lightMode")
  $("#lightBtn").addClass("d-none")
  $("#darkBtn").removeClass("d-none")
}
function darkMode(){
  $("body").removeClass("lightMode")
  $("#lightBtn").removeClass("d-none")
  $("#darkBtn").addClass("d-none")
}

function updateForm(){

  $("#refID").html(selectedEntry["refID"])
  $("#name").val(selectedEntry["name"])
  $("#date").val(selectedEntry["date"])
  $("#gift").val(selectedEntry["gift"])
  $("#urlInput").val(selectedEntry["urlInput"])
  $("#from").val(selectedEntry["from"])
  $("#cost").val(selectedEntry["cost"])
  $("#check").val(selectedEntry["check"])
  $("#address").val(selectedEntry["address"])

  if(selectedEntry["purchasedCount"] === true){
    $("#purchasedCount").prop('checked',true)
  }else{
    $("#purchasedCount").prop('checked',false)
  }
  if(selectedEntry["wrappedCount"] === true){
    $("#wrappedCount").prop('checked',true)
  }else{
    $("#wrappedCount").prop('checked',false)
  }
  if(selectedEntry["sentCount"] === true){
    $("#sentCount").prop('checked',true)
  }else{
    $("#sentCount").prop('checked',false)
  }
  if(selectedEntry["stockingCount"] === true){
    $("#stockingCount").prop('checked',true)
  }else{
    $("#stockingCount").prop('checked',false)
  }
}

//Btn select to edit in form
$(document).on('click','.btn-edit',function(event){
  event.preventDefault()

  var tblRow = $(this).closest('tr')
  var editedObject={}
  tblRow.find('.row-edit').each(function(index,val){
    let value = $(this).html()
    let prop = $(this).attr('col-name')
    editedObject[prop] = value
  })
  tblRow.find('.row-check').each(function(index,val){
    let value = $(this).is(":checked")
    let prop = $(this).attr('col-name')
    editedObject[prop] = value
  })
  editedObject["typeArray"] = "entryList"
  selectedEntry = editedObject
  updateForm()
  openEdit()
})

$(document).on('click','.row-check', function(event){
  event.preventDefault()
  var tblRow = $(this).closest('tr')
  var quickObject={}

  tblRow.find('.row-edit').each(function(index,val){
    let value = $(this).html()
    let prop = $(this).attr('col-name')
    quickObject[prop] = value
  })
  tblRow.find('.row-check').each(function(index,val){
    let value = $(this).is(":checked")
    let prop = $(this).attr('col-name')
    quickObject[prop] = value
  })
  quickObject["typeArray"] = "entryList"
  let editedRefID = quickObject["refID"]
  let indexRef = entryList.findIndex(obj =>{
    return obj.refID == editedRefID
  })

  selectedEntry = quickObject
  entryList[indexRef] = quickObject
  noiceList = [...entryList,...notesList]
  writeEntryList()
  inventoryCalc()

})

//Assigns Entry Values from Form
function saveEntry(){

  var saved = $("[data-type='entry']")
  for(var i=0; i<saved.length; i++){
    let value = $(saved[i]).val()
    let prop = $(saved[i]).attr("id")
    entry[prop] = value
  }
  var checked = $("[data-type='entryChecked']")
  for(var i=0; i<checked.length; i++){
    let value = $(checked[i]).prop("checked")
    let prop = $(checked[i]).attr("id")
    entry[prop] = value
  }
  entry["refID"] = Date.now()
  entry["typeArray"] = "entryList"

  //Push into log
  entryList.push({...entry})
  noiceList = [...entryList,...notesList]
  selectedEntry = entry
  exitForm()
  writeEntryList()
  inventoryCalc()
}

//Assigns Entry Values from Updated Form
function saveEdit(){

  var editedEntry = {}

  let editedRefID = selectedEntry["refID"]

  let indexRef = entryList.findIndex(obj =>{
    return obj.refID == editedRefID
  })

  var edited = $("[data-type='entry']")
  for(var i=0; i<edited.length; i++){
    let value = $(edited[i]).val()
    let prop = $(edited[i]).attr("id")
    editedEntry[prop] = value
  }
  var editedChecked = $("[data-type='entryChecked']")
  for(var i=0; i<editedChecked.length; i++){
    let value = $(editedChecked[i]).prop("checked")
    let prop = $(editedChecked[i]).attr("id")
    editedEntry[prop] = value
  }
  editedEntry["refID"] = selectedEntry["refID"]
  editedEntry["typeArray"] = "entryList"

  entryList[indexRef] = editedEntry
  noiceList = [...entryList,...notesList]
  exitForm()
  writeEntryList()
  inventoryCalc()
}

//Deletes Entire entry object from Form
function deleteEntry (){
  let editedRefID = selectedEntry["refID"]

  let indexRef = entryList.findIndex(obj =>{
    return obj.refID == editedRefID
  })

  entryList.splice(indexRef,1)
  noiceList = [...entryList,...notesList]
  exitForm()
  writeEntryList()
  inventoryCalc()
}

//Writes entries into Main Table
function writeEntryList(){
  var order1 = ["date","gift","urlInput","from","cost","check","address"]
  var order2 = ["purchasedCount","wrappedCount","sentCount","stockingCount"]

  var html = 
`
      <table class="table table-dark" id="niceListExport">
        <thead class="sticky-top z-1">
          <tr>
            <th style="min-width:200px">Name</th>
            <th class="d-none">RefID</th>
            <th class="d-none d-sm-table-cell">Date</th>
            <th class="d-none d-sm-table-cell">Gift</th>
            <th class="d-none d-sm-table-cell">Link</th>
            <th class="d-none d-sm-table-cell">From</th>
            <th class="d-none d-sm-table-cell">Cost</th>
            <th class="d-none d-sm-table-cell">Check</th>
            <th class="d-none d-sm-table-cell">Address</th>
            <th><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-bag" viewBox="0 0 16 16">
  <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>
</svg></th>
            <th><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-gift" viewBox="0 0 16 16">
  <path d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1v7.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 14.5V7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A3 3 0 0 1 3 2.506zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43zM9 3h2.932l.023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0zM1 4v2h6V4zm8 0v2h6V4zm5 3H9v8h4.5a.5.5 0 0 0 .5-.5zm-7 8V7H2v7.5a.5.5 0 0 0 .5.5z"/>
</svg></th>
            <th><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-truck" viewBox="0 0 16 16">
  <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zm1.294 7.456A2 2 0 0 1 4.732 11h5.536a2 2 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456M12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"/>
</svg></th>
          <th><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="14" height="18" viewBox="0 0 88 118">
                    <image xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFgAAAB2CAYAAABMM1RyAAAQAElEQVR4AeydCVgURxbH/
                    zXDKRqRbxPUbBLBeCTG9UKNMV4RTWI80F3Xi6AC3gcSEEViPFE0EhC8z5jEI5p4oG4ieMVkXW9dk+jGnJLNBm8EUeTc99qdLMd0TwPT40Cab2pmuqr69atfv66q96rpMXg1eKZQT9oxMED/
                    05SADlhTvIAOWAesMQGNxesWXJUB5+fnw8nJCX169cS6Natw6thRfPevr/HDpQt2k769+CU+P3QAixbMR2ufVhACKCgoUH1aHooFFxYWSgq2f6EdNm1Yj9iFMejc8UV4eLjDYKAWSKX28WY0GvH443XQr28fbNywDjHRc/F0/foSZFM7lDS1OWCTUgw3Zt4ctGzVAgajzdVQYiJb5uDoiP5/
                    6YeI8DfQsMHTqiDbvGU5ObmoVcsdo0cG44k/
                    PiHbGHsu6O7bFT179ICLiwvy8vIUVbUpYO5zXV1d0K2bL1lAA6k/U9TOXgupF+vQoT2aN28GBwcHyZLlVLU5YLdq1dCp/Yuo5e4up1OF820hoHGjhmjWtKl9Aeb+19HZCd71veDg6GALDpodw9XVFXVqe8LBaAS3S+5ANrVgVoQVMvBcR06jSpTv7OIMYRD2A7gSsbOaqja1YLVa//
                    DjT2jbviPqPukN74bP2jTVb9QEj3h4YnzIG7h67ZpalWXr2SVgWW0rYYEOWOOTpgPWAWtMQGPxugXrgDUmoLF43YIrC2Br6untVQ/H/34E/0n9weaB9++/
                    +RoZN69gyeJ38Nijj1a4WboFVxihsgDbAhbktxcU4sF6hrJilaE0Ly+f4hCkKbWL3s2+bAuYloo4OELhVLPKVLZMBwfjg5g2tUtOd9sCltOiCufrgDU+uTpgHbDGBDQWr1vw7xGwHnDX+KxXJfF6F6F0Nq1QpgO2AkQlETpgJTpWKNMBWwGikggdsBIdK5TpgK0AUUmEDliJjhXKdMBWgKgkQgesRMcKZTpgK0BUEqEDVqJjhTIdsBUgKomwP8BK2lbCMh2wxidNB6wD1piAxuJ1C9YBa0xAY/
                    G6BeuANSagsXjdgnXAGhPQWLxuwTpgjQloLP6BBWt8kN+zeB2wxmffZoBzcnLw6KN/wOyZb6F+fW+Nm2U/4m0CmP+Xwc2tOoYG+KNtax/
                    wk5zsB4G2mmgO2PScnlEjAhE0bChq1qypbYvsTLqmgBkuP5lpZDDBHf77g8vnWjPAElxnZ4wIHo6gwGGqLJf/
                    vetyaiq2fvQRMjIywU90YiUrc9IEMMN1JrjBBDc4cDjcVXYLn+5LQZ9+/
                    bFk6Qrcv39fB2zOsiS4Tk4YETQcIwID1cNNTkFk1HRcv35Dep6lOdmVMc+qFsxw+WGfwQw3iOC6qxvQklP2I3Iaw71epeCyQVgNcG5uHqq7VcOaFcswOSwU7irh/vuXXzBjdjTSrlytcnCtBjgvj+BWd0NCfBw6dHgRQqj7Z9mbt9Ixa848pKWlwdnZifWxYrIPURW2YO4WXF1cMX1aJNq/
                    8DzUPp72Vno6pk6Lwv4DB8EPrDMYKqyKfRAtoUWFWsVw2fKmRU5GX79e4DlvCflmN9Nv38bUyOnYv/
                    9QlYbLjS83YIbr6OiIkAnj0M/PD/wsRxZoKfH0670PNuLzv3+BvPw8svhyq2DpUHZRXq7WmS7pbr5d0a+vH2rUqK6qMffv52DVmnVYsXI17tzJsst5bm5uLjw9PVHf25vGBWdV7VKqVGbADJdT29atETklHHVq11aS/
                    1sZR9NWr12H5XYMlwdrZxdnjBk1AoHDAlDzkUd+07+8X8oMmB8QX++pJ/
                    FmVCSefEL9E6z5pHADYKfPO7l37x615494e/48jB09AjVrVhwun5QyATb1u+PHjkHDBvV5f9XJmVznkcFBGNj/r1J/zbJU76xxxXv3suHt5YWw0BC88nI3qB2s1ailGjBbLsdxA/yH4KWXOpfLKahWzRWhkyZIzz/nAbIgX/3PJahpTHnq3MvOhpfXUwh7IwSvvvKyVeGyPqoA8+XNlbnfHTbUHx61avFmuRIPiFGREejcuSOEQSg+/
                    7xcByjDTtkEt149gkuW26MMcNn7jJ63EIsTl4Gtn41F7rCqALP18jRs3NjR1E+p73flDurhUQtRERFo1bKFNA82nUC5+lrkM9ynaCwJmzQRPV59RbXl/nT5MmIWLMK6DRskD1QIoei5WgTMcA0GIwL8B+O5Js9Yra1e3vUwbcpkPP20N2zZHwshkJmZKZ3cZYmL8WeaZrq6uKhq12WCG/
                    tOPD7ZlwwesI1Go8X9LAJmCd4Eg3+gw93dnTdlU0FhIdhL44PLVipS0JIsOJIsmRdDeRpXpEiTr0IIKZDfpk1rafG1ebM/KVpfUSUuX05FbFwC/
                    lYGuLy/ImDJekkp/0GDULduXa6vmO7evYuZs+Zi+apVuE3usGLl/xV26dyJLDkCHh4eyMnJ/V+u9T/
                    4pDuR5zlk8ADERM/Bn5o+pxpuaurPEty9n+xDHkUN1ViuqQUG05eSn6Z+sV275+Hr2wXVXF1LVim2nZ+Xjw3vb8SnyclS578raQ/u0tyyWCUzG0ajAb16vYbQkAngECd7UmaqVShLgkuLAEMGD8Rbb05D0+eaqF7ZPn7iJMaFhCJpzx4akPNV72dSWBGwENT4nj1UPSQz7coVbN6yFRmZd5BDLnHMolgkp6QgJzfHdCzZT7asgX/9C62ADEeN6tWl/k22chkLTHCHvj6EHIhRZZoBnTh5CtHzF+DLL7+CEMqDmZxaioAbNWyANj4+Fn1yDuDMmD0Xv1Dw3NnRSYox3CHQc+fF4OjRY3TmC+SO/1s+z1ICAwMwaCA7Ii7gK+K3wnJ+keBStxAwZDDGjSG4NHtRK+rk6dMS3PMVgMvHMguY+15B8dker3aX7sbhinKpsKAQ23cm4eSp05LlCZrbcl0jjbBXr97AXLaAr77mLIupRvUaGD9ujNRlODo5oiKzi+zs+/B8zFMazMLDJkl9vEUFqAJ3a9s+3i6NJV+S3kKUz3JJlPQyC5j7X49a7ujm64saNWpIFeXert+8gfc3bsLNmzdRdMIthKD+yoDvvvse0WTJqbQcDxV//
                    BtHU8LC0LVLZxgMRlXWX1JsNq1I161bB5NCxsOvTy9Uq1atZBWz22zx6ze8h+kzZoMtlysJIfij3KkUYIbL0nh1gn+WjL/LpcKCAiTRYPbzzz9LfVTJekIIKf/kmbOYG7MQ//
                    n115JVzG7ztG1KRDhat24llZt0kjYsvHF3VbdObUyaOA59ywh39dr1SFyyHFlZWcWMxcIhFYvNAhZCwKeVD0WUlFeFcyh2+rdPk3E7PQNGBwezBxKC3OH8fBw4eBhx8Utw9eo1s/VKZnp71cPUyWFo1LCh1FWogcxwOXwaMmE8+vn1UW25fOKnRk2nqdhicn3vWQ0ut6kUYClTGNCyeTNY8nD2Je/Hjz/9SAHIQgjeUSYZqT/
                    Oo5ORtHs3Vq5ZS93JLZmaxbNbtmiOCFqhrksxZ0vTN4Zbu7YnJkorLOrh/kpXVfziROzctRt8DNa1uBYV2zIL2MenBVmvcjyU+6vDnx0B3+KkRimuw5GrTZu34INNm2i/DFWad+7SCWHhoahFAaacnJxS+/CJzSIHhy19aWI8/
                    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" x="0" y="0" width="88" height="118"/>
                  </svg></th>
          </tr>
        </thead>
        <tbody>
`
  for(var i=0; i<entryList.length; i++){

    html += '<tr row-id="'+entryList[i].refID+'">'
    html += '<td style="width:100px"><button class="row-edit btn btn-sm btn-secondary btn-edit" col-name="name">'+entryList[i].name+'</button></td>'
    html += '<td col-name="refID" class="row-edit d-none">'+entryList[i].refID+'</td>'

    for(var ii=0; ii<order1.length; ii++){
      html += '<td class="row-edit d-none d-sm-table-cell"'+'col-name="'+order1[ii]+'">'+entryList[i][order1[ii]]+'</td>'
    }

    for(var iii=0; iii<order2.length; iii++){

      if(entryList[i][order2[iii]] === true){
        html += '<td><input class = "row-check" col-name="'+order2[iii]+'" type="checkbox" checked></td>'
      }
      else {
        html += '<td><input class="row-check" col-name="'+order2[iii]+'" type="checkbox"></td>'
      }

    }
    html += "</tr>"
  }
  html += "</tbody>"
  html += "</table>"

  $("#niceList").html(html)
}

//Calculates inventory for Dashboard
function inventoryCalc(){

  var id = true
  var giftsPurchased = entryList.reduce((acc,cur) => cur.purchasedCount === id ? ++acc: acc, 0)
  var giftsWrapped = entryList.reduce((acc,cur) => cur.wrappedCount === id ? ++acc: acc, 0)
  var giftsSent = entryList.reduce((acc,cur) => cur.sentCount === id ? ++acc: acc, 0)
  var giftsStocked = entryList.reduce((acc,cur) => cur.stockingCount === id ? ++acc: acc, 0)

  var giftsTotal = entryList.length
  var giftsRemaining = giftsTotal - giftsSent

  console.log(giftsTotal, giftsRemaining, giftsPurchased,giftsWrapped,giftsSent,giftsStocked)

  $("#dashRemaining").html(giftsRemaining)
  $("#dashPurchased").html(giftsPurchased)
  $("#dashSent").html(giftsSent)

}

function saveNotes(){

  var noted = $("[data-type='noteEntry']")
  for(var i=0; i<noted.length; i++){
    let value = $(noted[i]).val()
    let prop = $(noted[i]).attr("id")
    notes[prop]= value
  }
  notes["typeArray"] = "notesList"

  //need to change if have post-it notes
  notesList.splice(0,1,notes)
  noiceList = [...entryList,...notesList]
  noNotes()
}

function writeNotesList(){
  var selectedNote = notesList[0]
  $("#notesText").val(selectedNote["notesText"])
}

//Uploads json text file
function readNoiceListAsTxt(){
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.txt,.json';
  input.addEventListener('change',function(noice){
    const file = noice.target.files[0];
    const readerNoice = new FileReader();
    readerNoice.addEventListener('load',function(noice){
      const text = noice.target.result;
      noiceList = JSON.parse(text);

      //separate via if statements for each array

      for(var i=0; i<noiceList.length; i++){
        if(noiceList[i].typeArray == "entryList"){
          entryList.push(noiceList[i])
        }
        if(noiceList[i].typeArray == "notesList"){
          notesList.push(noiceList[i])
        }
      }
      writeEntryList()
      writeNotesList()
      inventoryCalc()
    })
    readerNoice.readAsText(file);
  })
  input.click();
}
readNoiceListAsTxt(function(text){
  console.log('File contents:',text)
})

//downloads to json text file
function toJson(filename,placeholder){
  const json = JSON.stringify(placeholder,null,2);
  const blob = new Blob([json],{type:'application/json'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
}

function downloadToTxt(){
  let today = new Date()
  date = today.getFullYear()+""+(today.getMonth()+1)+""+today.getDate()
  let hours = today.getHours()
  let minutes = today.getMinutes()
  let seconds = today.getSeconds()
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  time = h+""+m+""+s

  noiceList = [...entryList,...notesList]
  toJson("NoiceList_"+date+"_"+time+"L.txt",noiceList)
}