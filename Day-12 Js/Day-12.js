let students = [
    { name: "John", marks: [80, 75, 90] },
    { name: "Emma", marks: [85, 95, 92] },
    { name: "David", marks: [70, 60, 65] }
];

students.forEach(student => {
    let avgMarks = student.marks.reduce((sum, mark) => sum + mark, 0) /
        student.marks.length;
    console.log(`${student.name} - Average Marks: ${avgMarks}`);
}); 

// smp-2

let orders = [
  {
    orderId: "001",
    customerName: "Alice",
    items: ["Laptop", "Mouse"],
    totalAmount: 1200
  },
  {
    orderId: "002",
    customerName: "Bob",
    items: ["Phone"],
    totalAmount: 800
  },
  {
    orderId: "003",
    customerName: "Alice",
    items: ["Keyboard"],
    totalAmount: 100
  }
];

function searchOrder() {
  let query = document.getElementById("searchInput").value.toLowerCase();
  let result = orders.find(order =>
    order.orderId.toLowerCase() === query ||
    order.customerName.toLowerCase() === query
  );

  let output = result
    ? `<p>Order ID: ${result.orderId}<br>Customer: ${result.customerName}<br>Items: ${result.items.join(", ")}<br>Total: $${result.totalAmount}</p>`
    : "<p>No matching order found.</p>";

  document.getElementById("searchResult").innerHTML = output;
}

function calculateRevenue() {
  let total = 0;
  for (let i = 0; i < orders.length; i++) {
    total += orders[i].totalAmount;
  }
  document.getElementById("revenueResult").innerHTML = `<p>Total Revenue: $${total}</p>`;
}

function filterOrders() {
  let customer = document.getElementById("filterInput").value.toLowerCase();
  let filtered = [];

  for (let i = 0; i < orders.length; i++) {
    if (orders[i].customerName.toLowerCase() === customer) {
      filtered.push(orders[i]);
    }
  }

  if (filtered.length === 0) {
    document.getElementById("filterResult").innerHTML = "<p>No orders found for this customer.</p>";
    return;
  }

  let output = "";
  for (let i = 0; i < filtered.length; i++) {
    output += `<p>Order ID: ${filtered[i].orderId}<br>Items: ${filtered[i].items.join(", ")}<br>Total: $${filtered[i].totalAmount}</p>`;
  }

  document.getElementById("filterResult").innerHTML = output;
}


// mp-1

let inventory = [
  { productId: "P001", name: "Laptop", category: "Electronics", quantity: 10, price: 50000 },
  { productId: "P002", name: "Chair", category: "Furniture", quantity: 25, price: 1500 },
  { productId: "P003", name: "Pen", category: "Stationery", quantity: 100, price: 10 }
];

function checkStock() {
  let query = document.getElementById("searchInput").value.toLowerCase();
  let product = inventory.find(item =>
    item.productId.toLowerCase() === query || item.name.toLowerCase() === query
  );

  let output = product
    ? `<p>Product: ${product.name}<br>Category: ${product.category}<br>Quantity: ${product.quantity}<br>Price: ₹${product.price}</p>`
    : "<p>Product not found.</p>";

  document.getElementById("stockResult").innerHTML = output;
}

function updateInventory() {
  let id = document.getElementById("updateId").value.toLowerCase();
  let qtyChange = parseInt(document.getElementById("updateQty").value);
  let product = inventory.find(item => item.productId.toLowerCase() === id);

  if (!product || isNaN(qtyChange)) {
    document.getElementById("updateResult").innerHTML = "<p>Invalid product ID or quantity.</p>";
    return;
  }

  product.quantity += qtyChange;
  if (product.quantity < 0) product.quantity = 0;

  document.getElementById("updateResult").innerHTML =
    `<p>Updated ${product.name}: Quantity is now ${product.quantity}</p>`;
}

function calculateInventoryValue() {
  let totalValue = 0;
  for (let i = 0; i < inventory.length; i++) {
    totalValue += inventory[i].quantity * inventory[i].price;
  }
  document.getElementById("valueResult").innerHTML =
    `<p>Total Inventory Value: ₹${totalValue}</p>`;
}


// mp-2

let books = [
  {
    bookId: "B001",
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    isAvailable: true,
    borrower: ""
  },
  {
    bookId: "B002",
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    genre: "Science",
    isAvailable: false,
    borrower: "Ravi"
  },
  {
    bookId: "B003",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Classic",
    isAvailable: true,
    borrower: ""
  }
];

function searchBooks() {
  let query = document.getElementById("searchInput").value.toLowerCase();
  let results = books.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query) ||
    book.genre.toLowerCase().includes(query)
  );

  if (results.length === 0) {
    document.getElementById("searchResult").innerHTML = "<p>No books found.</p>";
    return;
  }

  let output = results.map(book =>
    `<p><strong>${book.title}</strong> by ${book.author}<br>Genre: ${book.genre}<br>Status: ${book.isAvailable ? "Available" : "Borrowed by " + book.borrower}</p>`
  ).join("");
  document.getElementById("searchResult").innerHTML = output;
}

function updateBookStatus() {
  let bookId = document.getElementById("bookIdInput").value.trim();
  let borrower = document.getElementById("borrowerInput").value.trim();
  let book = books.find(b => b.bookId === bookId);

  if (!book) {
    document.getElementById("statusResult").innerHTML = "<p>Book not found.</p>";
    return;
  }

  if (borrower && book.isAvailable) {
    book.isAvailable = false;
    book.borrower = borrower;
    document.getElementById("statusResult").innerHTML = `<p>Book issued to ${borrower}.</p>`;
  } else if (!borrower && !book.isAvailable) {
    book.isAvailable = true;
    book.borrower = "";
    document.getElementById("statusResult").innerHTML = "<p>Book returned successfully.</p>";
  } else {
    document.getElementById("statusResult").innerHTML = "<p>Invalid operation. Check book status and borrower input.</p>";
  }
}

// List all available books
function listAvailableBooks() {
  let available = books.filter(book => book.isAvailable);

  if (available.length === 0) {
    document.getElementById("availableBooks").innerHTML = "<p>No books currently available.</p>";
    return;
  }

  let output = available.map(book =>
    `<p><strong>${book.title}</strong> by ${book.author}<br>Genre: ${book.genre}</p>`
  ).join("");
  document.getElementById("availableBooks").innerHTML = output;
}
