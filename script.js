let expenses = [];
let id = 1;

// Задание 1
function addExpense(title, amount, category) {
  expenses.push({ id: id++, title, amount, category });
}

// Задание 2
function printAllExpenses() {
  for (let i = 0; i < expenses.length; i++) {
    console.log(
      expenses[i].id,
      expenses[i].title,
      expenses[i].amount,
      expenses[i].category
    );
  }
}

// Задание 3
function getTotalAmount() {
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    total += expenses[i].amount;
  }

  console.log(total);
  return total;
}

// Задание 4
function getExpensesByCategory(category) {
  let filtered = [];
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    if (expenses[i].category == category) {
      filtered.push(expenses[i]);
      total += expenses[i].amount;
    }
  }

  console.log(total);
  return filtered;
}

// Задание 5
function findExpenseByTitle(text) {
  for (let i = 0; i < expenses.length; i++) {
    if (expenses[i].title.includes(text)) {
      return expenses[i];
    }
  }
  return null;
}

// Задание 6
const expenseTracker = {
  expenses,
  addExpense,
  getTotalAmount,
  getExpensesByCategory,
  findExpenseByTitle,
};

// Задание 7
function removeExpenseById(removeId) {
  let newExpenses = [];

  for (let i = 0; i < expenses.length; i++) {
    if (expenses[i].id !== removeId) {
      newExpenses.push(expenses[i]);
    }
  }

  expenses = newExpenses;
}

function printCategoryStats() {
  let stats = {};

  for (let i = 0; i < expenses.length; i++) {
    let cat = expenses[i].category;
    stats[cat] = (stats[cat] || 0) + expenses[i].amount;
  }

  console.log(stats);
}

addExpense("Кофе", 100, "Еда");
addExpense("Проезд", 50, "Транспорт");
addExpense("Обед", 300, "Еда");
printAllExpenses();
getTotalAmount();
getExpensesByCategory("Еда");
findExpenseByTitle("Кофе");
printCategoryStats();
removeExpenseById(2);
printAllExpenses();