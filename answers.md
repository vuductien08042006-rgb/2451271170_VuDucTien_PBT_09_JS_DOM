Câu A1.
1.
document
└── div#app
    ├── header
    │   ├── h1
    │   │   └── "Todo App"
    │   └── nav
    │       ├── a.active
    │       │   └── "All"
    │       ├── a
    │       │   └── "Active"
    │       └── a
    │           └── "Completed"
    │
    └── main
        ├── form#todoForm
        │   ├── input#todoInput
        │   └── button[type="submit"]
        │       └── "Add"
        │
        └── ul#todoList
            ├── li.todo-item
            │   └── "Learn HTML"
            └── li.todo-item.completed
                └── "Learn CSS"
    2.
        -Chọn thẻ <h1>
        document.querySelector("h1");
        -Chọn input trong form
        document.querySelector("#todoForm input");
        -Chọn tất cả .todo-item
        document.querySelectorAll(".todo-item");
        -Chọn link đang active
        document.querySelector("a.active");
        -Chọn <li> đầu tiên trong #todoList
        document.querySelector("#todoList li:first-child");
        -Chọn tất cả <a> bên trong <nav>
        document.querySelectorAll("nav a");
Câu A2.
    1. Giải thích sự khác nhau
        innerHTML dùng để đọc hoặc ghi nội dung dưới dạng HTML. Khi gán dữ liệu vào innerHTML, trình duyệt sẽ phân tích các thẻ HTML và tạo phần tử tương ứng.
    2. Khi nào dùng mỗi cái?
        Dùng innerHTML khi cần tạo hoặc chèn các thẻ HTML vào trang.
        Ví dụ:
        todoList.innerHTML += "<li>Learn JavaScript</li>";
        Dùng textContent khi hiển thị dữ liệu văn bản hoặc dữ liệu do người dùng nhập.
        Ví dụ:
        nameElement.textContent = userName;
    3. Tại sao innerHTML có thể gây lỗ hổng XSS?
        Vì innerHTML sẽ coi dữ liệu nhận được là HTML và thực thi các thuộc tính hoặc script độc hại.
        Ví dụ người dùng nhập:
        <img src="x" onerror="alert('Hacked!')">
        Code:
        const userInput = document.querySelector("#search").value;
        document.querySelector("#result").innerHTML = userInput;
        Khi đó trình duyệt tạo ra thẻ img. Do ảnh không tồn tại nên sự kiện onerror được kích hoạt và chạy:
        alert("Hacked!");
        Đây là một dạng tấn công XSS.
Câu A3.
        Khi click vào button (không có stopPropagation):
        BUTTON
        INNER
        OUTER
        Event bắt đầu từ #btn, rồi bubble lên #inner, rồi lên #outer — đúng thứ tự từ trong ra ngoài.
        Khi uncomment e.stopPropagation():
        BUTTON
        Chỉ in "BUTTON" rồi dừng. stopPropagation() chặn event không cho nổi lên các phần tử cha nữa.
        Câu C1.
        Lỗi 1.
        // Sai
        document.querySelector("#decrementBtn").addEventListener("onclick", function()

        // Đúng
        document.querySelector("#decrementBtn").addEventListener("click", function())
        Lỗi 2
        // Sai
        countDisplay = count;

        // Đúng
        countDisplay.textContent = count;
        Lỗi 3.
        // Sai
        historyList.innerHTML = null;

        // Đúng
        historyList.innerHTML = "";
        Lỗi 4.
        // Sai
        item.remove;

        // Đúng
        item.remove();
        Lỗi 5.
        // Sai
        count = localStorage.getItem("count");

        // Đúng
        count = Number(localStorage.getItem("count")) || 0;
        Lỗi 6.
        // Sai
        window.addEventListener("load", () => {
            count = localStorage.getItem("count");
            countDisplay.textContent = count;
        });

        // Đúng
        window.addEventListener("load", () => {
            count = Number(localStorage.getItem("count")) || 0;
            countDisplay.textContent = count;
            historyList.innerHTML = localStorage.getItem("history") || "";
        });
        Lỗi 7.
        // Sai
        countDisplay.innerHTML = count;

        // Đúng
        countDisplay.textContent = count;
        Lỗi 8.
        // Thiếu
        historyList.innerHTML = localStorage.getItem("history") || "";
        Lỗi 9.
        // Thiếu sau khi load history
        historyList.querySelectorAll("li").forEach(item => {
            item.addEventListener("click", function () {
                deleteHistory(this);
            });
        });
Câu C2.
    1. Giải thích
        Bind event cho 1000 phần tử riêng lẻ sẽ tạo 1000 event listener → tốn bộ nhớ, giảm hiệu năng.
        Khi thêm/xóa phần tử phải bind lại event.
        Event Delegation gắn 1 event listener lên phần tử cha, tận dụng Event Bubbling để xử lý các phần tử con → ít bộ nhớ hơn, dễ quản lý hơn.
    2.
        Refactor dùng DocumentFragment
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < 1000; i++) {
            const div = document.createElement("div");
            div.textContent = `Item ${i}`;
            fragment.appendChild(div);
        }
        document.body.appendChild(fragment);
        Tại sao nhanh hơn?
        Code ban đầu gọi:
        document.body.appendChild(div);
        1000 lần nên DOM phải cập nhật nhiều lần.
        DocumentFragment tạo các phần tử trong bộ nhớ trước, sau đó:
        document.body.appendChild(fragment);
        chỉ thêm vào DOM một lần.
        → Giảm số lần reflow/repaint, tăng hiệu năng và tốc độ xử lý.