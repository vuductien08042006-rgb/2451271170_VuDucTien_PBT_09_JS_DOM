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