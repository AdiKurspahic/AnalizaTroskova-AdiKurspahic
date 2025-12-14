var firebaseConfig = {
  apiKey: "AIzaSyBVXfHfiBb1sKisTx-QyIKsKL7BmJV3oRE",
  authDomain: "minibudzet-si.firebaseapp.com",
  databaseURL: "https://minibudzet-si-default-rtdb.firebaseio.com",
  projectId: "minibudzet-si",
  storageBucket: "minibudzet-si.firebasestorage.app",
  messagingSenderId: "760006464554",
  appId: "1:760006464554:web:529ccb5c79175cd4d99f53",
  measurementId: "G-HLXXGR35MB"
};

var app = firebase.initializeApp(firebaseConfig);
var database = firebase.database();
var expensesRef = database.ref("expenses");

window.onload = initAll;

function initAll() {
  document.getElementById("expenseForm").onsubmit = saveExpense;
  document.getElementById("cancelBtn").onclick = cancelEdit;
  expensesRef.on("value", renderExpenses);
}

function saveExpense() {
  var title = document.getElementById("title").value;
  var amount = document.getElementById("amount").value;
  var category = document.getElementById("category").value;
  var date = document.getElementById("date").value;
  var editId = document.getElementById("editId").value;

  if (title == "" || amount == "" || category == "" || date == "") {
    alert("Popuni sva polja!");
    return false;
  }

  var expenseObj = {
    title: title,
    amount: amount,
    category: category,
    date: date
  };

  if (editId == "") {
    var newRef = expensesRef.push();
    newRef.set(expenseObj);
  } else {
    database.ref("expenses/" + editId).set(expenseObj);
  }

  clearForm();
  return false;
}

function deleteExpense(id) {
  database.ref("expenses/" + id).set(null);
}

function startEdit(id, title, amount, category, date) {
  document.getElementById("title").value = title;
  document.getElementById("amount").value = amount;
  document.getElementById("category").value = category;
  document.getElementById("date").value = date;
  document.getElementById("editId").value = id;
  document.getElementById("saveBtn").value = "Sačuvaj izmjene";
}

function cancelEdit() {
  clearForm();
}

function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";
  document.getElementById("date").value = "";
  document.getElementById("editId").value = "";
  document.getElementById("saveBtn").value = "Dodaj trošak";
}

function renderExpenses(snapshot) {
  var data = snapshot.val();
  var listDiv = document.getElementById("list");
  var totalDiv = document.getElementById("total");

  var html = "";
  var total = 0;

  if (data) {
    for (var id in data) {
      var e = data[id];
      var a = parseFloat(e.amount);

      if (isNaN(a)) {
        a = 0;
      }

      total = total + a;

      html += '<div class="item">';
      html += '<div class="item-title">' + e.title + ' - ' + e.amount + '</div>';
      html += '<div class="item-meta">Kategorija: ' + e.category + ' | Datum: ' + e.date + '</div>';
      html += '<div class="item-actions">';
      html += '<input type="button" value="Edit" onclick="startEdit(\'' + id + '\', \'' + e.title + '\', \'' + e.amount + '\', \'' + e.category + '\', \'' + e.date + '\')" />';
      html += '<input type="button" value="Delete" onclick="deleteExpense(\'' + id + '\')" />';
      html += '</div>';
      html += '</div>';
    }
  } else {
    html = "<p>Nema unesenih troškova.</p>";
  }

  listDiv.innerHTML = html;
  totalDiv.innerHTML = total;
}