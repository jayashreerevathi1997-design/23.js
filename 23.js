// ==================== 50 JavaScript Tasks ====================
// Each task is a self-contained function that renders into #taskContainer

const taskNames = [
    "Login Form Validation",
    "Change Background Color",
    "Image Gallery with Flexbox",
    "Password Show/Hide Toggle",
    "Counter App",
    "Responsive Navbar with Flexbox",
    "Simple Calculator",
    "Dark/Light Theme Toggle",
    "Form Data Display After Submit",
    "Show/Hide Paragraph",
    "Responsive Card Layout (CSS Grid)",
    "Live Character Counter",
    "Dropdown Menu (CSS Only)",
    "Modal Popup",
    "Image Slider",
    "Email Format Validation",
    "Progress Bar",
    "Sticky Header",
    "To-Do List (Add Tasks)",
    "To-Do List (Add & Delete)",
    "Real-Time Search Filter",
    "Digital Clock",
    "Typing Effect Animation",
    "Accordion",
    "Scroll-to-Top Button",
    "Star Rating System",
    "Password Strength Indicator",
    "Tabs (Tab Switching)",
    "Responsive Pricing Table",
    "Image Preview Before Upload",
    "BMI Calculator",
    "Countdown Timer",
    "Sidebar Toggle",
    "Dynamic Table",
    "localStorage Form",
    "Quiz App",
    "Product Card with Hover Animation",
    "Responsive Footer with Social Icons",
    "Theme Switcher (Multiple Colors)",
    "Live Search Suggestion Box",
    "Mini E-Commerce (Add to Cart)",
    "Multi-Step Registration Form",
    "Drag and Drop Box",
    "Notes App (Edit & Delete)",
    "Stopwatch",
    "Filterable Image Gallery",
    "Collapsible FAQ Section",
    "Responsive Dashboard Layout",
    "Form Validation on Submit",
    "Dynamic Pagination"
];

// Build sidebar
const taskListEl = document.getElementById('taskList');
taskNames.forEach((name, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${i + 1}.</span> ${name}`;
    li.onclick = () => loadTask(i + 1);
    taskListEl.appendChild(li);
});

function loadTask(num) {
    document.querySelectorAll('.sidebar li').forEach((li, i) => {
        li.classList.toggle('active', i === num - 1);
    });
    const container = document.getElementById('taskContainer');
    container.innerHTML = `<button class="back-btn" onclick="goHome()">&#8592; Back to Home</button>
        <h2 class="task-title">Task ${num}: ${taskNames[num - 1]}</h2>
        <p class="task-desc">Task ${num} of 50</p><hr><div id="taskArea"></div>`;
    window['task' + num]();
}

function goHome() {
    document.querySelectorAll('.sidebar li').forEach(li => li.classList.remove('active'));
    document.getElementById('taskContainer').innerHTML = `<div class="welcome"><h1>50 JavaScript Tasks</h1><p>Select a task from the sidebar to begin.</p></div>`;
    document.body.style.background = '#f0f2f5';
}

// ==================== TASK 1: Login Form Validation ====================
function task1() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t1 input{width:100%;padding:10px;margin:5px 0;border:2px solid #ddd;border-radius:5px;font-size:14px}
        .t1 input.err{border-color:red}.t1 .error{color:red;font-size:12px}.t1 button{width:100%;padding:10px;background:#4CAF50;color:#fff;border:none;border-radius:5px;font-size:16px;cursor:pointer;margin-top:10px}.t1 button:hover{background:#45a049}.t1 .success{color:green;text-align:center;margin-top:10px;font-weight:bold}.t1{max-width:350px}</style>
        <div class="t1">
            <label><b>Username</b></label>
            <input type="text" id="t1user" placeholder="Enter username">
            <div class="error" id="t1userErr"></div>
            <label><b>Password</b></label>
            <input type="password" id="t1pass" placeholder="Enter password">
            <div class="error" id="t1passErr"></div>
            <button id="t1btn">Login</button>
            <div class="success" id="t1success"></div>
        </div>`;
    document.getElementById('t1btn').onclick = function () {
        const user = document.getElementById('t1user');
        const pass = document.getElementById('t1pass');
        let valid = true;
        document.getElementById('t1userErr').textContent = '';
        document.getElementById('t1passErr').textContent = '';
        document.getElementById('t1success').textContent = '';
        user.classList.remove('err'); pass.classList.remove('err');
        if (user.value.trim() === '') { document.getElementById('t1userErr').textContent = 'Username is required'; user.classList.add('err'); valid = false; }
        if (pass.value.trim() === '') { document.getElementById('t1passErr').textContent = 'Password is required'; pass.classList.add('err'); valid = false; }
        if (valid) document.getElementById('t1success').textContent = 'Login successful!';
    };
}

// ==================== TASK 2: Change Background Color ====================
function task2() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t2 button{padding:15px 30px;font-size:18px;border:none;border-radius:8px;cursor:pointer;background:#333;color:#fff;margin:5px}.t2 button:hover{background:#555}.t2{text-align:center;padding:30px}</style>
        <div class="t2">
            <p style="margin-bottom:15px">Click the button to change the page background color.</p>
            <button id="t2btn">Change Background</button>
            <button id="t2reset">Reset</button>
        </div>`;
    document.getElementById('t2btn').onclick = function () {
        const colors = ['#FF6B6B','#4ECDC4','#45B7D1','#96CEB4','#FFEAA7','#DDA0DD','#98D8C8','#F7DC6F','#BB8FCE','#85C1E9'];
        document.body.style.background = colors[Math.floor(Math.random() * colors.length)];
    };
    document.getElementById('t2reset').onclick = () => { document.body.style.background = '#f0f2f5'; };
}

// ==================== TASK 3: Image Gallery with Flexbox ====================
function task3() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t3{display:flex;flex-wrap:wrap;gap:15px;justify-content:center}.t3 img{width:200px;height:200px;object-fit:cover;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,0.15);transition:transform 0.3s;cursor:pointer}.t3 img:hover{transform:scale(1.05)}</style>
        <div class="t3">
            <img src="https://picsum.photos/200?random=1" alt="Image 1">
            <img src="https://picsum.photos/200?random=2" alt="Image 2">
            <img src="https://picsum.photos/200?random=3" alt="Image 3">
            <img src="https://picsum.photos/200?random=4" alt="Image 4">
        </div>`;
}

// ==================== TASK 4: Password Show/Hide Toggle ====================
function task4() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t4{max-width:350px}.t4 .pw{position:relative}.t4 input{width:100%;padding:10px;padding-right:65px;border:2px solid #ddd;border-radius:5px;font-size:14px}.t4 .tbtn{position:absolute;right:5px;top:50%;transform:translateY(-50%);background:#4CAF50;color:#fff;border:none;padding:6px 12px;border-radius:3px;cursor:pointer;font-size:12px}.t4 .tbtn:hover{background:#45a049}</style>
        <div class="t4">
            <label><b>Password</b></label>
            <div class="pw">
                <input type="password" id="t4pass" placeholder="Enter password">
                <button class="tbtn" id="t4btn">Show</button>
            </div>
        </div>`;
    document.getElementById('t4btn').onclick = function () {
        const inp = document.getElementById('t4pass');
        if (inp.type === 'password') { inp.type = 'text'; this.textContent = 'Hide'; }
        else { inp.type = 'password'; this.textContent = 'Show'; }
    };
}

// ==================== TASK 5: Counter App ====================
function task5() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t5{text-align:center;padding:20px}.t5 .num{font-size:60px;font-weight:bold;margin:20px 0;color:#333}.t5 button{padding:10px 25px;font-size:16px;border:none;border-radius:5px;cursor:pointer;color:#fff;margin:5px}.t5 .dec{background:#e74c3c}.t5 .dec:hover{background:#c0392b}.t5 .inc{background:#2ecc71}.t5 .inc:hover{background:#27ae60}.t5 .res{background:#3498db}.t5 .res:hover{background:#2980b9}</style>
        <div class="t5">
            <div class="num" id="t5count">0</div>
            <button class="dec" id="t5dec">- Decrement</button>
            <button class="res" id="t5res">Reset</button>
            <button class="inc" id="t5inc">+ Increment</button>
        </div>`;
    let count = 0;
    const display = document.getElementById('t5count');
    document.getElementById('t5dec').onclick = () => { count--; display.textContent = count; };
    document.getElementById('t5inc').onclick = () => { count++; display.textContent = count; };
    document.getElementById('t5res').onclick = () => { count = 0; display.textContent = count; };
}

// ==================== TASK 6: Responsive Navbar ====================
function task6() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t6 nav{display:flex;justify-content:space-between;align-items:center;background:#333;padding:15px 20px;border-radius:8px;flex-wrap:wrap}.t6 .logo{color:#fff;font-size:20px;font-weight:bold}.t6 .links{display:flex;list-style:none;gap:15px}.t6 .links a{color:#fff;text-decoration:none;padding:6px 12px;border-radius:5px;transition:background 0.3s}.t6 .links a:hover{background:#555}.t6 .ham{display:none;font-size:22px;color:#fff;cursor:pointer;background:none;border:none}@media(max-width:600px){.t6 .ham{display:block}.t6 .links{display:none;flex-basis:100%;flex-direction:column;align-items:center;padding-top:10px}.t6 .links.show{display:flex}}</style>
        <div class="t6">
            <nav>
                <div class="logo">MyBrand</div>
                <button class="ham" id="t6ham">&#9776;</button>
                <ul class="links" id="t6links">
                    <li><a href="#">Home</a></li><li><a href="#">About</a></li><li><a href="#">Services</a></li><li><a href="#">Contact</a></li>
                </ul>
            </nav>
            <p style="margin-top:15px;color:#888;text-align:center">Resize the browser to see the hamburger menu.</p>
        </div>`;
    document.getElementById('t6ham').onclick = () => document.getElementById('t6links').classList.toggle('show');
}

// ==================== TASK 7: Simple Calculator ====================
function task7() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t7{max-width:300px;margin:0 auto;background:#333;padding:20px;border-radius:15px}.t7 .disp{background:#1a1a2e;color:#fff;font-size:28px;text-align:right;padding:15px;border-radius:10px;margin-bottom:10px;min-height:55px;word-break:break-all}.t7 .btns{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.t7 button{padding:15px;font-size:16px;border:none;border-radius:8px;cursor:pointer;background:#555;color:#fff;transition:background 0.2s}.t7 button:hover{background:#666}.t7 .op{background:#f39c12}.t7 .op:hover{background:#e67e22}.t7 .eq{background:#2ecc71}.t7 .eq:hover{background:#27ae60}.t7 .cl{background:#e74c3c}.t7 .cl:hover{background:#c0392b}</style>
        <div class="t7">
            <div class="disp" id="t7disp">0</div>
            <div class="btns" id="t7btns"></div>
        </div>`;
    const layout = ['C','(',')','/',7,8,9,'*',4,5,6,'-',1,2,3,'+',0,'.','⌫','='];
    const classes = {'C':'cl','/':'op','*':'op','-':'op','+':'op','=':'eq'};
    const btnsDiv = document.getElementById('t7btns');
    let expr = '';
    const disp = document.getElementById('t7disp');
    layout.forEach(v => {
        const b = document.createElement('button');
        b.textContent = v;
        if (classes[v]) b.className = classes[v];
        b.onclick = () => {
            if (v === 'C') { expr = ''; disp.textContent = '0'; }
            else if (v === '⌫') { expr = expr.slice(0,-1); disp.textContent = expr || '0'; }
            else if (v === '=') {
                try { let r = Function('"use strict"; return (' + expr + ')')(); disp.textContent = r; expr = String(r); }
                catch { disp.textContent = 'Error'; expr = ''; }
            } else { expr += v; disp.textContent = expr; }
        };
        btnsDiv.appendChild(b);
    });
}

// ==================== TASK 8: Dark/Light Theme Toggle ====================
function task8() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t8{text-align:center;padding:30px}.t8 .box{padding:40px;border-radius:10px;transition:all 0.3s;background:#fff;color:#333;border:2px solid #ddd}.t8 .box.dark{background:#1a1a2e;color:#eee;border-color:#333}.t8 button{padding:10px 25px;font-size:16px;border:2px solid #333;border-radius:50px;cursor:pointer;background:transparent;color:inherit;margin-top:20px;transition:all 0.3s}.t8 button:hover{opacity:0.8}.t8 .box.dark button{border-color:#eee}</style>
        <div class="t8">
            <div class="box" id="t8box">
                <h2>Theme Toggle</h2>
                <p>Click the button to switch between dark and light mode.</p>
                <button id="t8btn">Toggle Dark Mode</button>
            </div>
        </div>`;
    document.getElementById('t8btn').onclick = function () {
        const box = document.getElementById('t8box');
        box.classList.toggle('dark');
        this.textContent = box.classList.contains('dark') ? 'Toggle Light Mode' : 'Toggle Dark Mode';
    };
}

// ==================== TASK 9: Form Data Display ====================
function task9() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t9{max-width:400px}.t9 input{width:100%;padding:10px;margin:5px 0 15px;border:2px solid #ddd;border-radius:5px;font-size:14px}.t9 button{width:100%;padding:10px;background:#3498db;color:#fff;border:none;border-radius:5px;font-size:16px;cursor:pointer}.t9 button:hover{background:#2980b9}.t9 .out{margin-top:20px;padding:15px;background:#e8f5e9;border-radius:8px;display:none}.t9 .out p{margin:5px 0}</style>
        <div class="t9">
            <label><b>Name</b></label><input type="text" id="t9name" placeholder="Enter name">
            <label><b>Email</b></label><input type="email" id="t9email" placeholder="Enter email">
            <label><b>City</b></label><input type="text" id="t9city" placeholder="Enter city">
            <button id="t9btn">Submit</button>
            <div class="out" id="t9out">
                <h3>Submitted Data:</h3>
                <p>Name: <b id="t9on"></b></p><p>Email: <b id="t9oe"></b></p><p>City: <b id="t9oc"></b></p>
            </div>
        </div>`;
    document.getElementById('t9btn').onclick = () => {
        document.getElementById('t9on').textContent = document.getElementById('t9name').value;
        document.getElementById('t9oe').textContent = document.getElementById('t9email').value;
        document.getElementById('t9oc').textContent = document.getElementById('t9city').value;
        document.getElementById('t9out').style.display = 'block';
    };
}

// ==================== TASK 10: Show/Hide Paragraph ====================
function task10() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t10{text-align:center;max-width:500px}.t10 button{padding:10px 25px;font-size:16px;background:#9b59b6;color:#fff;border:none;border-radius:5px;cursor:pointer;margin-bottom:20px}.t10 button:hover{background:#8e44ad}.t10 p{font-size:16px;color:#555;line-height:1.6}</style>
        <div class="t10">
            <button id="t10btn">Hide Paragraph</button>
            <p id="t10p">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
        </div>`;
    document.getElementById('t10btn').onclick = function () {
        const p = document.getElementById('t10p');
        if (p.style.display === 'none') { p.style.display = 'block'; this.textContent = 'Hide Paragraph'; }
        else { p.style.display = 'none'; this.textContent = 'Show Paragraph'; }
    };
}

// ==================== TASK 11: Responsive Card Layout (CSS Grid) ====================
function task11() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t11{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px}.t11 .card{background:#fff;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,0.1);overflow:hidden;transition:transform 0.3s}.t11 .card:hover{transform:translateY(-5px)}.t11 .card img{width:100%;height:150px;object-fit:cover}.t11 .card .info{padding:15px}.t11 .card h3{margin-bottom:8px;color:#333}.t11 .card p{color:#777;font-size:14px;line-height:1.5}</style>
        <div class="t11">
            <div class="card"><img src="https://picsum.photos/300/150?random=10" alt="Card"><div class="info"><h3>Card Title 1</h3><p>This is a sample card with some description text.</p></div></div>
            <div class="card"><img src="https://picsum.photos/300/150?random=11" alt="Card"><div class="info"><h3>Card Title 2</h3><p>This is a sample card with some description text.</p></div></div>
            <div class="card"><img src="https://picsum.photos/300/150?random=12" alt="Card"><div class="info"><h3>Card Title 3</h3><p>This is a sample card with some description text.</p></div></div>
            <div class="card"><img src="https://picsum.photos/300/150?random=13" alt="Card"><div class="info"><h3>Card Title 4</h3><p>This is a sample card with some description text.</p></div></div>
        </div>`;
}

// ==================== TASK 12: Live Character Counter ====================
function task12() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t12{max-width:500px}.t12 textarea{width:100%;height:150px;padding:12px;border:2px solid #ddd;border-radius:8px;font-size:14px;resize:vertical;font-family:inherit}.t12 .counter{text-align:right;margin-top:8px;font-size:14px;color:#888}.t12 .counter span{font-weight:bold;color:#333}</style>
        <div class="t12">
            <label><b>Type something (max 200 characters):</b></label><br><br>
            <textarea id="t12ta" maxlength="200" placeholder="Start typing..."></textarea>
            <div class="counter"><span id="t12count">0</span> / 200 characters</div>
        </div>`;
    document.getElementById('t12ta').oninput = function () {
        document.getElementById('t12count').textContent = this.value.length;
    };
}

// ==================== TASK 13: Dropdown Menu (CSS Only) ====================
function task13() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t13 .menu{display:flex;list-style:none;gap:0;background:#333;border-radius:8px;overflow:visible}.t13 .menu>li{position:relative}.t13 .menu>li>a{display:block;color:#fff;text-decoration:none;padding:12px 20px;transition:background 0.3s}.t13 .menu>li>a:hover{background:#555}.t13 .sub{display:none;position:absolute;top:100%;left:0;background:#444;list-style:none;min-width:180px;border-radius:0 0 8px 8px;box-shadow:0 4px 10px rgba(0,0,0,0.2)}.t13 .sub li a{display:block;color:#fff;text-decoration:none;padding:10px 20px;transition:background 0.3s}.t13 .sub li a:hover{background:#555}.t13 .menu>li:hover .sub{display:block}</style>
        <div class="t13">
            <ul class="menu">
                <li><a href="#">Home</a></li>
                <li><a href="#">Services &#9662;</a>
                    <ul class="sub"><li><a href="#">Web Design</a></li><li><a href="#">SEO</a></li><li><a href="#">Marketing</a></li></ul>
                </li>
                <li><a href="#">Products &#9662;</a>
                    <ul class="sub"><li><a href="#">Software</a></li><li><a href="#">Hardware</a></li></ul>
                </li>
                <li><a href="#">Contact</a></li>
            </ul>
            <p style="margin-top:20px;color:#888">Hover over "Services" or "Products" to see the dropdown.</p>
        </div>`;
}

// ==================== TASK 14: Modal Popup ====================
function task14() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t14{text-align:center;padding:30px}.t14 .openBtn{padding:12px 30px;font-size:16px;background:#3498db;color:#fff;border:none;border-radius:5px;cursor:pointer}.t14 .openBtn:hover{background:#2980b9}.t14 .overlay{display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.6);z-index:999;justify-content:center;align-items:center}.t14 .overlay.show{display:flex}.t14 .modal{background:#fff;padding:30px;border-radius:12px;max-width:400px;width:90%;text-align:center;position:relative}.t14 .modal h2{margin-bottom:10px}.t14 .modal p{color:#666;margin-bottom:20px}.t14 .closeBtn{position:absolute;top:10px;right:15px;font-size:24px;cursor:pointer;background:none;border:none;color:#888}.t14 .closeBtn:hover{color:#333}.t14 .modalOk{padding:8px 25px;background:#2ecc71;color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:14px}.t14 .modalOk:hover{background:#27ae60}</style>
        <div class="t14">
            <button class="openBtn" id="t14open">Open Modal</button>
            <div class="overlay" id="t14overlay">
                <div class="modal">
                    <button class="closeBtn" id="t14close">&times;</button>
                    <h2>Modal Title</h2>
                    <p>This is a modal popup. Click the X or OK to close it.</p>
                    <button class="modalOk" id="t14ok">OK</button>
                </div>
            </div>
        </div>`;
    document.getElementById('t14open').onclick = () => document.getElementById('t14overlay').classList.add('show');
    document.getElementById('t14close').onclick = () => document.getElementById('t14overlay').classList.remove('show');
    document.getElementById('t14ok').onclick = () => document.getElementById('t14overlay').classList.remove('show');
    document.getElementById('t14overlay').onclick = function(e) { if (e.target === this) this.classList.remove('show'); };
}

// ==================== TASK 15: Image Slider ====================
function task15() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t15{text-align:center;max-width:500px;margin:0 auto}.t15 .slider{position:relative;overflow:hidden;border-radius:10px;box-shadow:0 2px 15px rgba(0,0,0,0.2)}.t15 .slider img{width:100%;height:300px;object-fit:cover;display:block}.t15 .nav{margin-top:15px;display:flex;justify-content:center;gap:10px}.t15 .nav button{padding:10px 20px;border:none;border-radius:5px;cursor:pointer;background:#333;color:#fff;font-size:14px}.t15 .nav button:hover{background:#555}.t15 .dots{margin-top:10px;display:flex;justify-content:center;gap:8px}.t15 .dot{width:12px;height:12px;border-radius:50%;background:#ccc;cursor:pointer;border:none}.t15 .dot.active{background:#333}</style>
        <div class="t15">
            <div class="slider"><img id="t15img" src="https://picsum.photos/500/300?random=20" alt="Slide"></div>
            <div class="nav"><button id="t15prev">&#8592; Previous</button><button id="t15next">Next &#8594;</button></div>
            <div class="dots" id="t15dots"></div>
        </div>`;
    const images = ['https://picsum.photos/500/300?random=20','https://picsum.photos/500/300?random=21','https://picsum.photos/500/300?random=22','https://picsum.photos/500/300?random=23'];
    let idx = 0;
    const img = document.getElementById('t15img');
    const dotsDiv = document.getElementById('t15dots');
    images.forEach((_, i) => {
        const d = document.createElement('button');
        d.className = 'dot' + (i === 0 ? ' active' : '');
        d.onclick = () => { idx = i; update(); };
        dotsDiv.appendChild(d);
    });
    function update() {
        img.src = images[idx];
        dotsDiv.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
    }
    document.getElementById('t15prev').onclick = () => { idx = (idx - 1 + images.length) % images.length; update(); };
    document.getElementById('t15next').onclick = () => { idx = (idx + 1) % images.length; update(); };
}

// ==================== TASK 16: Email Format Validation ====================
function task16() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t16{max-width:400px}.t16 input{width:100%;padding:10px;border:2px solid #ddd;border-radius:5px;font-size:14px;margin:8px 0}.t16 button{width:100%;padding:10px;background:#3498db;color:#fff;border:none;border-radius:5px;font-size:16px;cursor:pointer;margin-top:5px}.t16 button:hover{background:#2980b9}.t16 .msg{margin-top:10px;padding:10px;border-radius:5px;text-align:center;font-weight:bold;display:none}</style>
        <div class="t16">
            <label><b>Email Address</b></label>
            <input type="text" id="t16email" placeholder="Enter email address">
            <button id="t16btn">Validate Email</button>
            <div class="msg" id="t16msg"></div>
        </div>`;
    document.getElementById('t16btn').onclick = function () {
        const email = document.getElementById('t16email').value;
        const msg = document.getElementById('t16msg');
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        msg.style.display = 'block';
        if (email.trim() === '') { msg.textContent = 'Please enter an email address'; msg.style.background = '#fff3cd'; msg.style.color = '#856404'; }
        else if (pattern.test(email)) { msg.textContent = 'Valid email format!'; msg.style.background = '#d4edda'; msg.style.color = '#155724'; }
        else { msg.textContent = 'Invalid email format!'; msg.style.background = '#f8d7da'; msg.style.color = '#721c24'; }
    };
}

// ==================== TASK 17: Progress Bar ====================
function task17() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t17{max-width:500px;text-align:center}.t17 .bar-bg{width:100%;background:#e0e0e0;border-radius:25px;overflow:hidden;height:30px;margin:20px 0}.t17 .bar-fill{height:100%;background:linear-gradient(90deg,#4CAF50,#45B7D1);border-radius:25px;transition:width 0.3s;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:bold;font-size:14px;width:0%}.t17 button{padding:10px 20px;border:none;border-radius:5px;cursor:pointer;color:#fff;font-size:14px;margin:5px}.t17 .inc{background:#4CAF50}.t17 .inc:hover{background:#45a049}.t17 .res{background:#e74c3c}.t17 .res:hover{background:#c0392b}</style>
        <div class="t17">
            <h3>Progress: <span id="t17val">0</span>%</h3>
            <div class="bar-bg"><div class="bar-fill" id="t17fill">0%</div></div>
            <button class="inc" id="t17inc">Increase 10%</button>
            <button class="res" id="t17res">Reset</button>
        </div>`;
    let progress = 0;
    function upd() {
        document.getElementById('t17fill').style.width = progress + '%';
        document.getElementById('t17fill').textContent = progress + '%';
        document.getElementById('t17val').textContent = progress;
    }
    document.getElementById('t17inc').onclick = () => { if (progress < 100) { progress += 10; upd(); } };
    document.getElementById('t17res').onclick = () => { progress = 0; upd(); };
}

// ==================== TASK 18: Sticky Header ====================
function task18() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t18 .scrollbox{height:400px;overflow-y:auto;border:2px solid #ddd;border-radius:8px;position:relative}.t18 .header{position:sticky;top:0;background:#333;color:#fff;padding:15px 20px;font-size:18px;font-weight:bold;z-index:10}.t18 .content{padding:20px}.t18 .content p{margin-bottom:20px;line-height:1.6;color:#555}</style>
        <div class="t18">
            <div class="scrollbox">
                <div class="header">Sticky Header - Scroll Down &#8595;</div>
                <div class="content">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                    <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    <p>Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra.</p>
                    <p>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent dapibus, neque id cursus faucibus.</p>
                    <p>Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.</p>
                </div>
            </div>
        </div>`;
}

// ==================== TASK 19: To-Do List (Add Tasks) ====================
function task19() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t19{max-width:450px}.t19 .add{display:flex;gap:10px;margin-bottom:15px}.t19 input{flex:1;padding:10px;border:2px solid #ddd;border-radius:5px;font-size:14px}.t19 button{padding:10px 20px;background:#4CAF50;color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:14px}.t19 button:hover{background:#45a049}.t19 ul{list-style:none}.t19 li{padding:12px;background:#f9f9f9;margin-bottom:8px;border-radius:5px;border-left:4px solid #4CAF50;display:flex;align-items:center;gap:10px}.t19 li input[type=checkbox]{width:18px;height:18px;cursor:pointer}.t19 li.done{text-decoration:line-through;opacity:0.6}</style>
        <div class="t19">
            <div class="add"><input type="text" id="t19inp" placeholder="Add a task..."><button id="t19btn">Add</button></div>
            <ul id="t19list"></ul>
        </div>`;
    function addTask() {
        const inp = document.getElementById('t19inp');
        if (inp.value.trim() === '') return;
        const li = document.createElement('li');
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.onchange = function () { li.classList.toggle('done', this.checked); };
        const span = document.createElement('span');
        span.textContent = inp.value;
        li.appendChild(cb);
        li.appendChild(span);
        document.getElementById('t19list').appendChild(li);
        inp.value = '';
        inp.focus();
    }
    document.getElementById('t19btn').onclick = addTask;
    document.getElementById('t19inp').onkeydown = (e) => { if (e.key === 'Enter') addTask(); };
}

// ==================== TASK 20: To-Do List (Add & Delete) ====================
function task20() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t20{max-width:450px}.t20 .add{display:flex;gap:10px;margin-bottom:15px}.t20 input{flex:1;padding:10px;border:2px solid #ddd;border-radius:5px;font-size:14px}.t20 .abtn{padding:10px 20px;background:#4CAF50;color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:14px}.t20 .abtn:hover{background:#45a049}.t20 ul{list-style:none}.t20 li{padding:12px;background:#f9f9f9;margin-bottom:8px;border-radius:5px;border-left:4px solid #3498db;display:flex;align-items:center;justify-content:space-between}.t20 li.done span{text-decoration:line-through;opacity:0.6}.t20 .left{display:flex;align-items:center;gap:10px}.t20 .del{background:#e74c3c;color:#fff;border:none;padding:5px 10px;border-radius:3px;cursor:pointer;font-size:12px}.t20 .del:hover{background:#c0392b}</style>
        <div class="t20">
            <div class="add"><input type="text" id="t20inp" placeholder="Add a task..."><button class="abtn" id="t20btn">Add</button></div>
            <ul id="t20list"></ul>
        </div>`;
    function addTask() {
        const inp = document.getElementById('t20inp');
        if (inp.value.trim() === '') return;
        const li = document.createElement('li');
        const left = document.createElement('div');
        left.className = 'left';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.style.cssText = 'width:18px;height:18px;cursor:pointer';
        cb.onchange = function () { li.classList.toggle('done', this.checked); };
        const span = document.createElement('span');
        span.textContent = inp.value;
        left.appendChild(cb);
        left.appendChild(span);
        const del = document.createElement('button');
        del.className = 'del';
        del.textContent = 'Delete';
        del.onclick = () => li.remove();
        li.appendChild(left);
        li.appendChild(del);
        document.getElementById('t20list').appendChild(li);
        inp.value = '';
        inp.focus();
    }
    document.getElementById('t20btn').onclick = addTask;
    document.getElementById('t20inp').onkeydown = (e) => { if (e.key === 'Enter') addTask(); };
}

// ==================== TASK 21: Real-Time Search Filter ====================
function task21() {
    const area = document.getElementById('taskArea');
    const items = ['Apple','Banana','Cherry','Date','Elderberry','Fig','Grape','Honeydew','Kiwi','Lemon','Mango','Nectarine','Orange','Papaya','Quince','Raspberry','Strawberry','Tangerine','Watermelon'];
    area.innerHTML = `
        <style>.t21{max-width:400px}.t21 input{width:100%;padding:10px;border:2px solid #ddd;border-radius:5px;font-size:14px;margin-bottom:10px}.t21 ul{list-style:none}.t21 li{padding:10px;background:#f9f9f9;margin-bottom:5px;border-radius:5px;border-left:4px solid #3498db}</style>
        <div class="t21">
            <input type="text" id="t21search" placeholder="Search fruits...">
            <ul id="t21list">${items.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>`;
    document.getElementById('t21search').oninput = function () {
        const q = this.value.toLowerCase();
        document.querySelectorAll('#t21list li').forEach(li => {
            li.style.display = li.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
    };
}

// ==================== TASK 22: Digital Clock ====================
function task22() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t22{text-align:center;padding:30px}.t22 .clock{font-size:60px;font-weight:bold;font-family:'Courier New',monospace;color:#333;background:#f0f0f0;display:inline-block;padding:20px 40px;border-radius:15px;box-shadow:0 2px 15px rgba(0,0,0,0.1)}.t22 .date{font-size:18px;color:#888;margin-top:15px}</style>
        <div class="t22">
            <div class="clock" id="t22clock"></div>
            <div class="date" id="t22date"></div>
        </div>`;
    function updateClock() {
        const now = new Date();
        document.getElementById('t22clock').textContent = now.toLocaleTimeString();
        document.getElementById('t22date').textContent = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
    updateClock();
    window.t22interval = setInterval(updateClock, 1000);
}

// ==================== TASK 23: Typing Effect Animation ====================
function task23() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t23{text-align:center;padding:40px}.t23 .text{font-size:28px;font-family:'Courier New',monospace;color:#333;border-right:3px solid #333;padding-right:5px;display:inline-block;min-height:35px}</style>
        <div class="t23">
            <div class="text" id="t23text"></div>
            <p style="margin-top:20px;color:#888">Watch the typing effect!</p>
        </div>`;
    const phrases = ['Hello, World!', 'Welcome to JavaScript!', 'This is a typing effect.', 'Built with vanilla JS!'];
    let phraseIdx = 0, charIdx = 0, deleting = false;
    const el = document.getElementById('t23text');
    function type() {
        const current = phrases[phraseIdx];
        if (!deleting) {
            el.textContent = current.substring(0, charIdx + 1);
            charIdx++;
            if (charIdx === current.length) { deleting = true; setTimeout(type, 1500); return; }
            setTimeout(type, 100);
        } else {
            el.textContent = current.substring(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; setTimeout(type, 500); return; }
            setTimeout(type, 50);
        }
    }
    type();
}

// ==================== TASK 24: Accordion ====================
function task24() {
    const area = document.getElementById('taskArea');
    const data = [
        { q: 'What is JavaScript?', a: 'JavaScript is a programming language used to create interactive web pages. It runs in the browser and can also be used on the server with Node.js.' },
        { q: 'What is HTML?', a: 'HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of a web page.' },
        { q: 'What is CSS?', a: 'CSS (Cascading Style Sheets) is used to style and layout web pages. It controls colors, fonts, spacing, and responsive design.' },
        { q: 'What is React?', a: 'React is a JavaScript library for building user interfaces, developed by Facebook. It uses a component-based architecture.' }
    ];
    area.innerHTML = `
        <style>.t24{max-width:600px}.t24 .item{margin-bottom:8px;border:2px solid #ddd;border-radius:8px;overflow:hidden}.t24 .item-head{padding:15px;background:#f9f9f9;cursor:pointer;font-weight:bold;display:flex;justify-content:space-between;align-items:center;transition:background 0.3s}.t24 .item-head:hover{background:#eee}.t24 .item-body{padding:0 15px;max-height:0;overflow:hidden;transition:max-height 0.3s,padding 0.3s}.t24 .item.open .item-body{max-height:200px;padding:15px}.t24 .item.open .item-head{background:#3498db;color:#fff}.t24 .arrow{transition:transform 0.3s}.t24 .item.open .arrow{transform:rotate(180deg)}</style>
        <div class="t24">${data.map((d, i) => `<div class="item" id="t24item${i}"><div class="item-head" onclick="t24toggle(${i})">${d.q}<span class="arrow">&#9660;</span></div><div class="item-body">${d.a}</div></div>`).join('')}</div>`;
    window.t24toggle = function (idx) {
        document.querySelectorAll('.t24 .item').forEach((item, i) => {
            item.classList.toggle('open', i === idx && !item.classList.contains('open'));
        });
    };
}

// ==================== TASK 25: Scroll-to-Top Button ====================
function task25() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t25 .scrollbox{height:400px;overflow-y:auto;border:2px solid #ddd;border-radius:8px;position:relative;padding:20px}.t25 .scrollbox p{margin-bottom:20px;line-height:1.6;color:#555}.t25 .topbtn{position:sticky;bottom:15px;float:right;width:45px;height:45px;border-radius:50%;background:#3498db;color:#fff;border:none;font-size:20px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,0.2);display:none}.t25 .topbtn:hover{background:#2980b9}</style>
        <div class="t25">
            <div class="scrollbox" id="t25box">
                <p>Scroll down to see the "Back to Top" button appear.</p>
                ${Array(10).fill('<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>').join('')}
                <button class="topbtn" id="t25btn">&#8593;</button>
            </div>
        </div>`;
    const box = document.getElementById('t25box');
    const btn = document.getElementById('t25btn');
    box.onscroll = () => { btn.style.display = box.scrollTop > 100 ? 'block' : 'none'; };
    btn.onclick = () => box.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== TASK 26: Star Rating System ====================
function task26() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t26{text-align:center;padding:20px}.t26 .stars{font-size:50px;cursor:pointer;display:inline-flex;gap:5px}.t26 .star{color:#ddd;transition:color 0.2s}.t26 .star.active{color:#f39c12}.t26 .star:hover{color:#f1c40f}.t26 .msg{margin-top:15px;font-size:18px;color:#555}</style>
        <div class="t26">
            <h3 style="margin-bottom:15px">Rate Us!</h3>
            <div class="stars" id="t26stars">
                <span class="star" data-val="1">&#9733;</span>
                <span class="star" data-val="2">&#9733;</span>
                <span class="star" data-val="3">&#9733;</span>
                <span class="star" data-val="4">&#9733;</span>
                <span class="star" data-val="5">&#9733;</span>
            </div>
            <div class="msg" id="t26msg">Click a star to rate</div>
        </div>`;
    const labels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
    let rating = 0;
    document.querySelectorAll('.t26 .star').forEach(star => {
        star.onmouseover = function () {
            const val = +this.dataset.val;
            document.querySelectorAll('.t26 .star').forEach((s, i) => s.style.color = i < val ? '#f1c40f' : '#ddd');
        };
        star.onmouseout = function () {
            document.querySelectorAll('.t26 .star').forEach((s, i) => {
                s.style.color = ''; s.classList.toggle('active', i < rating);
            });
        };
        star.onclick = function () {
            rating = +this.dataset.val;
            document.getElementById('t26msg').textContent = `You rated: ${rating}/5 - ${labels[rating]}`;
            document.querySelectorAll('.t26 .star').forEach((s, i) => s.classList.toggle('active', i < rating));
        };
    });
}

// ==================== TASK 27: Password Strength Indicator ====================
function task27() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t27{max-width:400px}.t27 input{width:100%;padding:10px;border:2px solid #ddd;border-radius:5px;font-size:14px;margin:8px 0}.t27 .bar-bg{height:8px;background:#e0e0e0;border-radius:4px;overflow:hidden;margin-top:5px}.t27 .bar-fill{height:100%;border-radius:4px;transition:width 0.3s,background 0.3s;width:0%}.t27 .label{margin-top:8px;font-weight:bold;font-size:14px}</style>
        <div class="t27">
            <label><b>Enter Password</b></label>
            <input type="password" id="t27pass" placeholder="Type a password...">
            <div class="bar-bg"><div class="bar-fill" id="t27bar"></div></div>
            <div class="label" id="t27label"></div>
            <ul style="margin-top:10px;color:#888;font-size:13px">
                <li>At least 8 characters</li><li>Contains uppercase letter</li><li>Contains number</li><li>Contains special character</li>
            </ul>
        </div>`;
    document.getElementById('t27pass').oninput = function () {
        const val = this.value;
        let score = 0;
        if (val.length >= 8) score++;
        if (/[A-Z]/.test(val)) score++;
        if (/[0-9]/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val)) score++;
        const bar = document.getElementById('t27bar');
        const label = document.getElementById('t27label');
        const levels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
        const colors = ['', '#e74c3c', '#f39c12', '#3498db', '#2ecc71'];
        const widths = ['0%', '25%', '50%', '75%', '100%'];
        bar.style.width = widths[score];
        bar.style.background = colors[score];
        label.textContent = val ? levels[score] : '';
        label.style.color = colors[score];
    };
}

// ==================== TASK 28: Tabs (Tab Switching) ====================
function task28() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t28 .tabs{display:flex;border-bottom:2px solid #ddd}.t28 .tab{padding:12px 25px;cursor:pointer;background:#f0f0f0;border:none;font-size:14px;transition:all 0.3s;border-bottom:3px solid transparent}.t28 .tab:hover{background:#e0e0e0}.t28 .tab.active{background:#fff;border-bottom-color:#3498db;color:#3498db;font-weight:bold}.t28 .content{padding:20px;border:2px solid #ddd;border-top:none;border-radius:0 0 8px 8px;min-height:150px}.t28 .panel{display:none}.t28 .panel.active{display:block}</style>
        <div class="t28">
            <div class="tabs">
                <button class="tab active" onclick="t28switch(0)">Tab 1</button>
                <button class="tab" onclick="t28switch(1)">Tab 2</button>
                <button class="tab" onclick="t28switch(2)">Tab 3</button>
            </div>
            <div class="content">
                <div class="panel active">
                    <h3>Tab 1 Content</h3>
                    <p>This is the content for the first tab. You can put any HTML here.</p>
                </div>
                <div class="panel">
                    <h3>Tab 2 Content</h3>
                    <p>This is the content for the second tab. Different content for different tabs!</p>
                </div>
                <div class="panel">
                    <h3>Tab 3 Content</h3>
                    <p>This is the content for the third tab. Tabs help organize information.</p>
                </div>
            </div>
        </div>`;
    window.t28switch = function (idx) {
        document.querySelectorAll('.t28 .tab').forEach((t, i) => t.classList.toggle('active', i === idx));
        document.querySelectorAll('.t28 .panel').forEach((p, i) => p.classList.toggle('active', i === idx));
    };
}

// ==================== TASK 29: Responsive Pricing Table ====================
function task29() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t29{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;text-align:center}.t29 .plan{background:#fff;border:2px solid #ddd;border-radius:12px;padding:30px 20px;transition:transform 0.3s,box-shadow 0.3s}.t29 .plan:hover{transform:translateY(-5px);box-shadow:0 5px 20px rgba(0,0,0,0.1)}.t29 .plan.popular{border-color:#3498db;position:relative}.t29 .badge{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:#3498db;color:#fff;padding:4px 15px;border-radius:20px;font-size:12px}.t29 .plan h3{font-size:20px;margin-bottom:10px}.t29 .price{font-size:40px;font-weight:bold;color:#333;margin:15px 0}.t29 .price span{font-size:16px;color:#888}.t29 ul{list-style:none;margin:20px 0;text-align:left}.t29 ul li{padding:8px 0;border-bottom:1px solid #eee;color:#555}.t29 .pbtn{width:100%;padding:10px;border:none;border-radius:5px;cursor:pointer;font-size:14px;color:#fff;background:#333}.t29 .pbtn:hover{background:#555}.t29 .plan.popular .pbtn{background:#3498db}.t29 .plan.popular .pbtn:hover{background:#2980b9}</style>
        <div class="t29">
            <div class="plan">
                <h3>Basic</h3><div class="price">$9<span>/mo</span></div>
                <ul><li>1 Website</li><li>10GB Storage</li><li>Email Support</li><li>Free SSL</li></ul>
                <button class="pbtn">Choose Plan</button>
            </div>
            <div class="plan popular">
                <div class="badge">Popular</div>
                <h3>Pro</h3><div class="price">$29<span>/mo</span></div>
                <ul><li>10 Websites</li><li>50GB Storage</li><li>Priority Support</li><li>Free SSL + CDN</li></ul>
                <button class="pbtn">Choose Plan</button>
            </div>
            <div class="plan">
                <h3>Enterprise</h3><div class="price">$99<span>/mo</span></div>
                <ul><li>Unlimited Sites</li><li>500GB Storage</li><li>24/7 Support</li><li>All Features</li></ul>
                <button class="pbtn">Choose Plan</button>
            </div>
        </div>`;
}

// ==================== TASK 30: Image Preview Before Upload ====================
function task30() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t30{max-width:400px;text-align:center}.t30 .upload-area{border:3px dashed #ddd;border-radius:10px;padding:40px;cursor:pointer;transition:border-color 0.3s;margin-bottom:15px}.t30 .upload-area:hover{border-color:#3498db}.t30 .upload-area p{color:#888}.t30 input[type=file]{display:none}.t30 .preview{max-width:100%;max-height:300px;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,0.2);display:none;margin-top:15px}</style>
        <div class="t30">
            <div class="upload-area" id="t30area" onclick="document.getElementById('t30file').click()">
                <p>Click to upload an image</p>
                <p style="font-size:12px">JPG, PNG, GIF</p>
            </div>
            <input type="file" id="t30file" accept="image/*">
            <img class="preview" id="t30preview">
        </div>`;
    document.getElementById('t30file').onchange = function () {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const preview = document.getElementById('t30preview');
                preview.src = e.target.result;
                preview.style.display = 'block';
                document.getElementById('t30area').innerHTML = `<p>File: ${file.name}</p><p style="font-size:12px">Click to change</p>`;
            };
            reader.readAsDataURL(file);
        }
    };
}

// ==================== TASK 31: BMI Calculator ====================
function task31() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t31{max-width:400px}.t31 input{width:100%;padding:10px;margin:5px 0 15px;border:2px solid #ddd;border-radius:5px;font-size:14px}.t31 button{width:100%;padding:10px;background:#3498db;color:#fff;border:none;border-radius:5px;font-size:16px;cursor:pointer}.t31 button:hover{background:#2980b9}.t31 .result{margin-top:15px;padding:20px;border-radius:8px;text-align:center;display:none;font-size:18px;font-weight:bold}</style>
        <div class="t31">
            <label><b>Weight (kg)</b></label>
            <input type="number" id="t31wt" placeholder="Enter weight in kg">
            <label><b>Height (cm)</b></label>
            <input type="number" id="t31ht" placeholder="Enter height in cm">
            <button id="t31btn">Calculate BMI</button>
            <div class="result" id="t31res"></div>
        </div>`;
    document.getElementById('t31btn').onclick = function () {
        const wt = parseFloat(document.getElementById('t31wt').value);
        const ht = parseFloat(document.getElementById('t31ht').value) / 100;
        const res = document.getElementById('t31res');
        if (!wt || !ht || wt <= 0 || ht <= 0) { res.style.display = 'block'; res.style.background = '#fff3cd'; res.style.color = '#856404'; res.textContent = 'Please enter valid values'; return; }
        const bmi = (wt / (ht * ht)).toFixed(1);
        let category, color;
        if (bmi < 18.5) { category = 'Underweight'; color = '#3498db'; }
        else if (bmi < 25) { category = 'Normal'; color = '#2ecc71'; }
        else if (bmi < 30) { category = 'Overweight'; color = '#f39c12'; }
        else { category = 'Obese'; color = '#e74c3c'; }
        res.style.display = 'block';
        res.style.background = color + '22';
        res.style.color = color;
        res.innerHTML = `BMI: ${bmi}<br><span style="font-size:14px">${category}</span>`;
    };
}

// ==================== TASK 32: Countdown Timer ====================
function task32() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t32{text-align:center;padding:20px}.t32 .inputs{display:flex;gap:10px;justify-content:center;margin-bottom:20px;flex-wrap:wrap}.t32 input{width:80px;padding:10px;text-align:center;border:2px solid #ddd;border-radius:5px;font-size:16px}.t32 .display{font-size:50px;font-weight:bold;font-family:'Courier New',monospace;color:#333;margin:20px 0}.t32 button{padding:10px 20px;border:none;border-radius:5px;cursor:pointer;color:#fff;font-size:14px;margin:5px}.t32 .start{background:#2ecc71}.t32 .start:hover{background:#27ae60}.t32 .stop{background:#e74c3c}.t32 .stop:hover{background:#c0392b}.t32 .reset{background:#3498db}.t32 .reset:hover{background:#2980b9}</style>
        <div class="t32">
            <div class="inputs">
                <div><label>Hours</label><br><input type="number" id="t32h" value="0" min="0"></div>
                <div><label>Minutes</label><br><input type="number" id="t32m" value="1" min="0" max="59"></div>
                <div><label>Seconds</label><br><input type="number" id="t32s" value="0" min="0" max="59"></div>
            </div>
            <div class="display" id="t32disp">00:01:00</div>
            <button class="start" id="t32start">Start</button>
            <button class="stop" id="t32stop">Stop</button>
            <button class="reset" id="t32reset">Reset</button>
        </div>`;
    let total = 60, timer = null;
    const disp = document.getElementById('t32disp');
    function fmt(s) {
        const h = String(Math.floor(s / 3600)).padStart(2, '0');
        const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
        const sec = String(s % 60).padStart(2, '0');
        return `${h}:${m}:${sec}`;
    }
    function getInput() {
        return (+document.getElementById('t32h').value || 0) * 3600 + (+document.getElementById('t32m').value || 0) * 60 + (+document.getElementById('t32s').value || 0);
    }
    document.getElementById('t32start').onclick = () => {
        if (timer) return;
        if (total <= 0) total = getInput();
        timer = setInterval(() => {
            total--;
            disp.textContent = fmt(total);
            if (total <= 0) { clearInterval(timer); timer = null; disp.textContent = "Time's Up!"; }
        }, 1000);
    };
    document.getElementById('t32stop').onclick = () => { clearInterval(timer); timer = null; };
    document.getElementById('t32reset').onclick = () => { clearInterval(timer); timer = null; total = getInput(); disp.textContent = fmt(total); };
    total = getInput(); disp.textContent = fmt(total);
}

// ==================== TASK 33: Sidebar Toggle ====================
function task33() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t33{position:relative;height:400px;overflow:hidden;border:2px solid #ddd;border-radius:8px}.t33 .side{position:absolute;left:-220px;top:0;width:220px;height:100%;background:#1a1a2e;color:#fff;padding:20px;transition:left 0.3s;z-index:10}.t33 .side.open{left:0}.t33 .side h3{margin-bottom:15px;border-bottom:1px solid #444;padding-bottom:10px}.t33 .side ul{list-style:none}.t33 .side li{padding:10px;cursor:pointer;border-radius:5px;transition:background 0.2s}.t33 .side li:hover{background:#333}.t33 .body{padding:20px;margin-left:0;transition:margin-left 0.3s}.t33 .body.shifted{margin-left:220px}.t33 .toggleBtn{padding:10px 20px;background:#333;color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:14px}.t33 .toggleBtn:hover{background:#555}</style>
        <div class="t33">
            <div class="side" id="t33side">
                <h3>Sidebar</h3>
                <ul><li>Dashboard</li><li>Profile</li><li>Settings</li><li>Messages</li><li>Logout</li></ul>
            </div>
            <div class="body" id="t33body">
                <button class="toggleBtn" id="t33btn">&#9776; Toggle Sidebar</button>
                <p style="margin-top:20px;color:#555">Click the button to open/close the sidebar.</p>
            </div>
        </div>`;
    document.getElementById('t33btn').onclick = () => {
        document.getElementById('t33side').classList.toggle('open');
        document.getElementById('t33body').classList.toggle('shifted');
    };
}

// ==================== TASK 34: Dynamic Table ====================
function task34() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t34{max-width:600px}.t34 .form{display:flex;gap:10px;margin-bottom:15px;flex-wrap:wrap}.t34 input{flex:1;min-width:100px;padding:8px;border:2px solid #ddd;border-radius:5px;font-size:14px}.t34 .abtn{padding:8px 20px;background:#4CAF50;color:#fff;border:none;border-radius:5px;cursor:pointer}.t34 .abtn:hover{background:#45a049}.t34 table{width:100%;border-collapse:collapse}.t34 th{background:#333;color:#fff;padding:10px;text-align:left}.t34 td{padding:10px;border-bottom:1px solid #ddd}.t34 tr:hover{background:#f5f5f5}.t34 .del{background:#e74c3c;color:#fff;border:none;padding:5px 10px;border-radius:3px;cursor:pointer;font-size:12px}.t34 .del:hover{background:#c0392b}</style>
        <div class="t34">
            <div class="form">
                <input type="text" id="t34name" placeholder="Name">
                <input type="text" id="t34email" placeholder="Email">
                <input type="text" id="t34city" placeholder="City">
                <button class="abtn" id="t34add">Add Row</button>
            </div>
            <table><thead><tr><th>Name</th><th>Email</th><th>City</th><th>Action</th></tr></thead><tbody id="t34body"></tbody></table>
        </div>`;
    document.getElementById('t34add').onclick = function () {
        const name = document.getElementById('t34name').value.trim();
        const email = document.getElementById('t34email').value.trim();
        const city = document.getElementById('t34city').value.trim();
        if (!name || !email || !city) return;
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${name}</td><td>${email}</td><td>${city}</td><td><button class="del">Delete</button></td>`;
        tr.querySelector('.del').onclick = () => tr.remove();
        document.getElementById('t34body').appendChild(tr);
        document.getElementById('t34name').value = '';
        document.getElementById('t34email').value = '';
        document.getElementById('t34city').value = '';
    };
}

// ==================== TASK 35: localStorage Form ====================
function task35() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t35{max-width:400px}.t35 input{width:100%;padding:10px;margin:5px 0 15px;border:2px solid #ddd;border-radius:5px;font-size:14px}.t35 button{padding:10px 20px;border:none;border-radius:5px;cursor:pointer;color:#fff;font-size:14px;margin:5px}.t35 .save{background:#4CAF50}.t35 .save:hover{background:#45a049}.t35 .load{background:#3498db}.t35 .load:hover{background:#2980b9}.t35 .clear{background:#e74c3c}.t35 .clear:hover{background:#c0392b}.t35 .msg{margin-top:10px;padding:10px;border-radius:5px;display:none;text-align:center}</style>
        <div class="t35">
            <label><b>Name</b></label><input type="text" id="t35name" placeholder="Enter name">
            <label><b>Email</b></label><input type="email" id="t35email" placeholder="Enter email">
            <label><b>Phone</b></label><input type="text" id="t35phone" placeholder="Enter phone">
            <div>
                <button class="save" id="t35save">Save to localStorage</button>
                <button class="load" id="t35load">Load Data</button>
                <button class="clear" id="t35clr">Clear Storage</button>
            </div>
            <div class="msg" id="t35msg"></div>
        </div>`;
    function showMsg(text, bg, color) {
        const msg = document.getElementById('t35msg');
        msg.textContent = text; msg.style.display = 'block'; msg.style.background = bg; msg.style.color = color;
        setTimeout(() => msg.style.display = 'none', 2000);
    }
    document.getElementById('t35save').onclick = () => {
        const data = { name: document.getElementById('t35name').value, email: document.getElementById('t35email').value, phone: document.getElementById('t35phone').value };
        localStorage.setItem('t35data', JSON.stringify(data));
        showMsg('Data saved!', '#d4edda', '#155724');
    };
    document.getElementById('t35load').onclick = () => {
        const data = JSON.parse(localStorage.getItem('t35data') || '{}');
        document.getElementById('t35name').value = data.name || '';
        document.getElementById('t35email').value = data.email || '';
        document.getElementById('t35phone').value = data.phone || '';
        showMsg('Data loaded!', '#cce5ff', '#004085');
    };
    document.getElementById('t35clr').onclick = () => {
        localStorage.removeItem('t35data');
        document.getElementById('t35name').value = '';
        document.getElementById('t35email').value = '';
        document.getElementById('t35phone').value = '';
        showMsg('Storage cleared!', '#f8d7da', '#721c24');
    };
}

// ==================== TASK 36: Quiz App ====================
function task36() {
    const area = document.getElementById('taskArea');
    const questions = [
        { q: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink Text Mode Language'], ans: 0 },
        { q: 'Which language is used for styling web pages?', options: ['Python', 'CSS', 'Java', 'C++'], ans: 1 },
        { q: 'What does JS stand for?', options: ['JavaStyle', 'JustScript', 'JavaScript', 'JScript'], ans: 2 },
        { q: 'Which HTML tag is used for the largest heading?', options: ['<head>', '<h6>', '<heading>', '<h1>'], ans: 3 },
        { q: 'Which symbol is used for comments in JavaScript?', options: ['//', '<!-- -->', '# ', '** **'], ans: 0 }
    ];
    let current = 0, score = 0, answered = false;
    function render() {
        const qObj = questions[current];
        area.innerHTML = `
            <style>.t36{max-width:500px}.t36 .q{font-size:18px;font-weight:bold;margin-bottom:15px;color:#333}.t36 .progress{font-size:13px;color:#888;margin-bottom:10px}.t36 .opt{display:block;width:100%;padding:12px;margin:8px 0;border:2px solid #ddd;border-radius:8px;cursor:pointer;font-size:14px;text-align:left;background:#fff;transition:all 0.2s}.t36 .opt:hover{border-color:#3498db;background:#f0f8ff}.t36 .opt.correct{border-color:#2ecc71;background:#d4edda}.t36 .opt.wrong{border-color:#e74c3c;background:#f8d7da}.t36 .next{padding:10px 25px;background:#3498db;color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:14px;margin-top:10px;display:none}.t36 .next:hover{background:#2980b9}.t36 .score{text-align:center;padding:30px;font-size:22px}</style>
            <div class="t36">
                <div class="progress">Question ${current + 1} of ${questions.length}</div>
                <div class="q">${qObj.q}</div>
                <div id="t36opts">${qObj.options.map((o, i) => `<button class="opt" data-idx="${i}">${o}</button>`).join('')}</div>
                <button class="next" id="t36next">Next &rarr;</button>
            </div>`;
        answered = false;
        document.querySelectorAll('.t36 .opt').forEach(btn => {
            btn.onclick = function () {
                if (answered) return;
                answered = true;
                const idx = +this.dataset.idx;
                if (idx === qObj.ans) { this.classList.add('correct'); score++; }
                else { this.classList.add('wrong'); document.querySelectorAll('.t36 .opt')[qObj.ans].classList.add('correct'); }
                document.getElementById('t36next').style.display = 'inline-block';
            };
        });
        document.getElementById('t36next').onclick = () => {
            current++;
            if (current < questions.length) render();
            else area.innerHTML = `<div class="t36"><div class="score">Quiz Complete!<br>Score: ${score} / ${questions.length}<br><br><button onclick="task36()" style="padding:10px 25px;background:#3498db;color:#fff;border:none;border-radius:5px;cursor:pointer">Restart</button></div></div>`;
        };
    }
    current = 0; score = 0; render();
}

// ==================== TASK 37: Product Card with Hover Animation ====================
function task37() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t37{display:flex;flex-wrap:wrap;gap:20px;justify-content:center}.t37 .card{width:250px;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.1);transition:transform 0.3s,box-shadow 0.3s;cursor:pointer}.t37 .card:hover{transform:translateY(-10px);box-shadow:0 10px 25px rgba(0,0,0,0.2)}.t37 .card img{width:100%;height:180px;object-fit:cover;transition:transform 0.3s}.t37 .card:hover img{transform:scale(1.1)}.t37 .card .info{padding:15px}.t37 .card h3{margin-bottom:5px;color:#333}.t37 .card .price{font-size:20px;font-weight:bold;color:#e74c3c;margin:8px 0}.t37 .card .old{text-decoration:line-through;color:#888;font-size:14px;margin-left:5px}.t37 .card .buy{width:100%;padding:8px;background:#333;color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:14px;transition:background 0.3s}.t37 .card .buy:hover{background:#4CAF50}</style>
        <div class="t37">
            <div class="card"><img src="https://picsum.photos/250/180?random=30" alt="Product"><div class="info"><h3>Wireless Headphones</h3><div class="price">$49.99 <span class="old">$79.99</span></div><button class="buy">Add to Cart</button></div></div>
            <div class="card"><img src="https://picsum.photos/250/180?random=31" alt="Product"><div class="info"><h3>Smart Watch</h3><div class="price">$129.99 <span class="old">$199.99</span></div><button class="buy">Add to Cart</button></div></div>
            <div class="card"><img src="https://picsum.photos/250/180?random=32" alt="Product"><div class="info"><h3>Laptop Stand</h3><div class="price">$34.99 <span class="old">$49.99</span></div><button class="buy">Add to Cart</button></div></div>
        </div>`;
}

// ==================== TASK 38: Responsive Footer with Social Icons ====================
function task38() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t38 footer{background:#1a1a2e;color:#ccc;padding:40px 20px 20px;border-radius:10px}.t38 .footer-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:30px;margin-bottom:20px}.t38 .footer-grid h3{color:#fff;margin-bottom:10px;font-size:16px}.t38 .footer-grid ul{list-style:none}.t38 .footer-grid li{padding:4px 0}.t38 .footer-grid a{color:#888;text-decoration:none;transition:color 0.3s;font-size:14px}.t38 .footer-grid a:hover{color:#4ECDC4}.t38 .social{display:flex;gap:12px;margin-top:10px}.t38 .social a{display:inline-flex;width:40px;height:40px;border-radius:50%;background:#333;color:#fff;align-items:center;justify-content:center;text-decoration:none;font-size:18px;transition:background 0.3s}.t38 .social a:hover{background:#4ECDC4}.t38 .bottom{text-align:center;padding-top:20px;border-top:1px solid #333;font-size:13px;color:#666}</style>
        <div class="t38">
            <footer>
                <div class="footer-grid">
                    <div>
                        <h3>Company</h3>
                        <ul><li><a href="#">About</a></li><li><a href="#">Careers</a></li><li><a href="#">Blog</a></li></ul>
                    </div>
                    <div>
                        <h3>Support</h3>
                        <ul><li><a href="#">Help Center</a></li><li><a href="#">Contact</a></li><li><a href="#">FAQ</a></li></ul>
                    </div>
                    <div>
                        <h3>Legal</h3>
                        <ul><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li><li><a href="#">Cookies</a></li></ul>
                    </div>
                    <div>
                        <h3>Follow Us</h3>
                        <div class="social">
                            <a href="#" title="Facebook">f</a>
                            <a href="#" title="Twitter">t</a>
                            <a href="#" title="Instagram">i</a>
                            <a href="#" title="LinkedIn">in</a>
                        </div>
                    </div>
                </div>
                <div class="bottom">&copy; 2025 MyBrand. All rights reserved.</div>
            </footer>
        </div>`;
}

// ==================== TASK 39: Theme Switcher (Multiple Colors) ====================
function task39() {
    const area = document.getElementById('taskArea');
    const themes = [
        { name: 'Default', bg: '#fff', text: '#333', accent: '#3498db' },
        { name: 'Ocean', bg: '#1a1a2e', text: '#eee', accent: '#4ECDC4' },
        { name: 'Sunset', bg: '#2d1b69', text: '#f0f0f0', accent: '#f39c12' },
        { name: 'Forest', bg: '#1b4332', text: '#d8f3dc', accent: '#95d5b2' },
        { name: 'Rose', bg: '#fff0f3', text: '#590d22', accent: '#ff4d6d' }
    ];
    area.innerHTML = `
        <style>.t39{text-align:center}.t39 .preview{padding:40px;border-radius:12px;margin-bottom:20px;transition:all 0.3s;border:2px solid #ddd}.t39 .preview h2{margin-bottom:10px}.t39 .colors{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.t39 .cbtn{padding:10px 20px;border:2px solid #ddd;border-radius:8px;cursor:pointer;font-size:14px;transition:all 0.2s;background:#fff}.t39 .cbtn:hover{transform:scale(1.05)}.t39 .cbtn.active{border-color:#333;font-weight:bold}</style>
        <div class="t39">
            <div class="preview" id="t39preview">
                <h2>Preview Area</h2>
                <p>Select a theme below to see it applied here.</p>
            </div>
            <div class="colors" id="t39colors"></div>
        </div>`;
    const colorsDiv = document.getElementById('t39colors');
    themes.forEach((t, i) => {
        const btn = document.createElement('button');
        btn.className = 'cbtn' + (i === 0 ? ' active' : '');
        btn.textContent = t.name;
        btn.style.borderLeftColor = t.accent;
        btn.style.borderLeftWidth = '4px';
        btn.onclick = () => {
            const p = document.getElementById('t39preview');
            p.style.background = t.bg;
            p.style.color = t.text;
            p.style.borderColor = t.accent;
            colorsDiv.querySelectorAll('.cbtn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        };
        colorsDiv.appendChild(btn);
    });
}

// ==================== TASK 40: Live Search Suggestion Box ====================
function task40() {
    const area = document.getElementById('taskArea');
    const data = ['JavaScript','Python','Java','C++','C#','Ruby','PHP','Swift','Kotlin','TypeScript','Go','Rust','Scala','Perl','R','MATLAB','Dart','Lua','Haskell','Elixir'];
    area.innerHTML = `
        <style>.t40{max-width:400px;position:relative}.t40 input{width:100%;padding:12px;border:2px solid #ddd;border-radius:8px;font-size:14px}.t40 .suggestions{position:absolute;top:100%;left:0;right:0;background:#fff;border:2px solid #ddd;border-top:none;border-radius:0 0 8px 8px;max-height:200px;overflow-y:auto;display:none;box-shadow:0 4px 10px rgba(0,0,0,0.1);z-index:10}.t40 .suggestions div{padding:10px 12px;cursor:pointer;transition:background 0.2s;font-size:14px}.t40 .suggestions div:hover{background:#f0f8ff}.t40 .suggestions div b{color:#3498db}</style>
        <div class="t40">
            <input type="text" id="t40inp" placeholder="Search programming languages..." autocomplete="off">
            <div class="suggestions" id="t40sugg"></div>
        </div>`;
    const inp = document.getElementById('t40inp');
    const sugg = document.getElementById('t40sugg');
    inp.oninput = function () {
        const q = this.value.toLowerCase();
        if (!q) { sugg.style.display = 'none'; return; }
        const matches = data.filter(d => d.toLowerCase().includes(q));
        if (matches.length === 0) { sugg.style.display = 'none'; return; }
        sugg.innerHTML = matches.map(m => {
            const idx = m.toLowerCase().indexOf(q);
            return `<div>${m.substring(0, idx)}<b>${m.substring(idx, idx + q.length)}</b>${m.substring(idx + q.length)}</div>`;
        }).join('');
        sugg.style.display = 'block';
        sugg.querySelectorAll('div').forEach(d => {
            d.onclick = () => { inp.value = d.textContent; sugg.style.display = 'none'; };
        });
    };
    document.addEventListener('click', (e) => { if (!e.target.closest('.t40')) sugg.style.display = 'none'; });
}

// ==================== TASK 41: Mini E-Commerce (Add to Cart) ====================
function task41() {
    const area = document.getElementById('taskArea');
    const products = [
        { name: 'Wireless Mouse', price: 29.99, img: 'https://picsum.photos/200/150?random=40' },
        { name: 'Keyboard', price: 49.99, img: 'https://picsum.photos/200/150?random=41' },
        { name: 'USB Hub', price: 19.99, img: 'https://picsum.photos/200/150?random=42' },
        { name: 'Monitor Stand', price: 39.99, img: 'https://picsum.photos/200/150?random=43' }
    ];
    area.innerHTML = `
        <style>.t41 .cart-bar{background:#333;color:#fff;padding:12px 20px;border-radius:8px;display:flex;justify-content:space-between;margin-bottom:20px;font-size:16px}.t41 .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:15px}.t41 .pcard{background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.1);text-align:center}.t41 .pcard img{width:100%;height:130px;object-fit:cover}.t41 .pcard .pinfo{padding:12px}.t41 .pcard h4{margin-bottom:5px}.t41 .pcard .pprice{color:#e74c3c;font-weight:bold;font-size:18px;margin-bottom:10px}.t41 .pcard .addBtn{padding:8px 16px;background:#4CAF50;color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:13px}.t41 .pcard .addBtn:hover{background:#45a049}</style>
        <div class="t41">
            <div class="cart-bar">Cart Items: <span id="t41count">0</span> &nbsp;|&nbsp; Total: $<span id="t41total">0.00</span></div>
            <div class="grid" id="t41grid"></div>
        </div>`;
    let cartCount = 0, cartTotal = 0;
    const grid = document.getElementById('t41grid');
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'pcard';
        card.innerHTML = `<img src="${p.img}" alt="${p.name}"><div class="pinfo"><h4>${p.name}</h4><div class="pprice">$${p.price.toFixed(2)}</div><button class="addBtn">Add to Cart</button></div>`;
        card.querySelector('.addBtn').onclick = function () {
            cartCount++;
            cartTotal += p.price;
            document.getElementById('t41count').textContent = cartCount;
            document.getElementById('t41total').textContent = cartTotal.toFixed(2);
            this.textContent = 'Added!';
            this.style.background = '#888';
            setTimeout(() => { this.textContent = 'Add to Cart'; this.style.background = '#4CAF50'; }, 1000);
        };
        grid.appendChild(card);
    });
}

// ==================== TASK 42: Multi-Step Registration Form ====================
function task42() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t42{max-width:450px}.t42 .steps{display:flex;justify-content:center;gap:5px;margin-bottom:20px}.t42 .step{width:35px;height:35px;border-radius:50%;background:#ddd;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:14px;color:#888}.t42 .step.active{background:#3498db;color:#fff}.t42 .step.done{background:#2ecc71;color:#fff}.t42 .step-line{width:30px;height:2px;background:#ddd;align-self:center}.t42 .step-line.done{background:#2ecc71}.t42 .page{display:none}.t42 .page.active{display:block}.t42 input{width:100%;padding:10px;margin:5px 0 15px;border:2px solid #ddd;border-radius:5px;font-size:14px}.t42 select{width:100%;padding:10px;margin:5px 0 15px;border:2px solid #ddd;border-radius:5px;font-size:14px}.t42 .btns{display:flex;justify-content:space-between;margin-top:10px}.t42 button{padding:10px 25px;border:none;border-radius:5px;cursor:pointer;font-size:14px;color:#fff}.t42 .prev{background:#888}.t42 .prev:hover{background:#666}.t42 .next{background:#3498db}.t42 .next:hover{background:#2980b9}.t42 .submit{background:#2ecc71}.t42 .submit:hover{background:#27ae60}.t42 .done-msg{text-align:center;padding:30px;color:#2ecc71;font-size:20px;font-weight:bold}</style>
        <div class="t42">
            <div class="steps" id="t42steps">
                <div class="step active">1</div><div class="step-line"></div>
                <div class="step">2</div><div class="step-line"></div>
                <div class="step">3</div>
            </div>
            <div class="page active" id="t42p0">
                <h3>Step 1: Personal Info</h3>
                <label><b>Full Name</b></label><input type="text" id="t42name" placeholder="Enter full name">
                <label><b>Email</b></label><input type="email" id="t42email" placeholder="Enter email">
            </div>
            <div class="page" id="t42p1">
                <h3>Step 2: Address</h3>
                <label><b>Address</b></label><input type="text" id="t42addr" placeholder="Enter address">
                <label><b>City</b></label><input type="text" id="t42city" placeholder="Enter city">
            </div>
            <div class="page" id="t42p2">
                <h3>Step 3: Account</h3>
                <label><b>Username</b></label><input type="text" id="t42user" placeholder="Choose username">
                <label><b>Password</b></label><input type="password" id="t42pass" placeholder="Choose password">
            </div>
            <div class="btns">
                <button class="prev" id="t42prev" style="visibility:hidden">Previous</button>
                <button class="next" id="t42next">Next</button>
            </div>
        </div>`;
    let step = 0;
    const pages = [document.getElementById('t42p0'), document.getElementById('t42p1'), document.getElementById('t42p2')];
    const stepEls = document.querySelectorAll('.t42 .step');
    const lines = document.querySelectorAll('.t42 .step-line');
    function updateUI() {
        pages.forEach((p, i) => p.classList.toggle('active', i === step));
        stepEls.forEach((s, i) => { s.classList.toggle('active', i === step); s.classList.toggle('done', i < step); });
        lines.forEach((l, i) => l.classList.toggle('done', i < step));
        document.getElementById('t42prev').style.visibility = step === 0 ? 'hidden' : 'visible';
        const nextBtn = document.getElementById('t42next');
        if (step === 2) { nextBtn.textContent = 'Submit'; nextBtn.className = 'submit'; }
        else { nextBtn.textContent = 'Next'; nextBtn.className = 'next'; }
    }
    document.getElementById('t42next').onclick = () => {
        if (step < 2) { step++; updateUI(); }
        else {
            area.innerHTML = '<div class="t42"><div class="done-msg">Registration Complete!<br><span style="font-size:14px;color:#888">Thank you for registering.</span></div></div>';
        }
    };
    document.getElementById('t42prev').onclick = () => { if (step > 0) { step--; updateUI(); } };
}

// ==================== TASK 43: Drag and Drop Box ====================
function task43() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t43{display:flex;gap:30px;justify-content:center;flex-wrap:wrap;padding:20px}.t43 .dropzone{width:250px;min-height:250px;border:3px dashed #ddd;border-radius:12px;padding:15px;text-align:center;transition:all 0.3s}.t43 .dropzone.over{border-color:#3498db;background:#f0f8ff}.t43 .dropzone h3{margin-bottom:10px;color:#555}.t43 .item{padding:12px;margin:8px 0;background:#3498db;color:#fff;border-radius:8px;cursor:grab;font-size:14px;transition:opacity 0.3s}.t43 .item:active{cursor:grabbing}.t43 .item.dragging{opacity:0.4}</style>
        <div class="t43">
            <div class="dropzone" id="t43zone1">
                <h3>Box A</h3>
                <div class="item" draggable="true" id="t43i1">Item 1</div>
                <div class="item" draggable="true" id="t43i2">Item 2</div>
                <div class="item" draggable="true" id="t43i3">Item 3</div>
            </div>
            <div class="dropzone" id="t43zone2">
                <h3>Box B</h3>
            </div>
        </div>`;
    let dragItem = null;
    document.querySelectorAll('.t43 .item').forEach(item => {
        item.ondragstart = function () { dragItem = this; setTimeout(() => this.classList.add('dragging'), 0); };
        item.ondragend = function () { this.classList.remove('dragging'); dragItem = null; };
    });
    document.querySelectorAll('.t43 .dropzone').forEach(zone => {
        zone.ondragover = (e) => { e.preventDefault(); zone.classList.add('over'); };
        zone.ondragleave = () => zone.classList.remove('over');
        zone.ondrop = (e) => { e.preventDefault(); zone.classList.remove('over'); if (dragItem) zone.appendChild(dragItem); };
    });
}

// ==================== TASK 44: Notes App (Edit & Delete) ====================
function task44() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t44{max-width:500px}.t44 .add{display:flex;gap:10px;margin-bottom:15px}.t44 textarea{flex:1;padding:10px;border:2px solid #ddd;border-radius:5px;font-size:14px;resize:none;height:60px;font-family:inherit}.t44 .abtn{padding:10px 20px;background:#4CAF50;color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:14px;align-self:flex-end}.t44 .abtn:hover{background:#45a049}.t44 .note{padding:15px;background:#fffde7;border-left:4px solid #f39c12;margin-bottom:10px;border-radius:0 8px 8px 0;position:relative}.t44 .note p{margin-bottom:8px;color:#333;white-space:pre-wrap}.t44 .note .actions{display:flex;gap:5px}.t44 .note button{padding:4px 10px;border:none;border-radius:3px;cursor:pointer;font-size:12px;color:#fff}.t44 .note .edit{background:#3498db}.t44 .note .edit:hover{background:#2980b9}.t44 .note .del{background:#e74c3c}.t44 .note .del:hover{background:#c0392b}.t44 .note .save{background:#2ecc71}.t44 .note .save:hover{background:#27ae60}.t44 .note textarea{width:100%;padding:8px;border:1px solid #ddd;border-radius:4px;font-size:14px;resize:none;font-family:inherit;margin-bottom:5px}.t44 .time{font-size:11px;color:#999;margin-bottom:5px}</style>
        <div class="t44">
            <div class="add">
                <textarea id="t44inp" placeholder="Write a note..."></textarea>
                <button class="abtn" id="t44add">Add</button>
            </div>
            <div id="t44notes"></div>
        </div>`;
    function addNote() {
        const inp = document.getElementById('t44inp');
        if (inp.value.trim() === '') return;
        const note = document.createElement('div');
        note.className = 'note';
        const time = new Date().toLocaleString();
        note.innerHTML = `<div class="time">${time}</div><p>${inp.value}</p><div class="actions"><button class="edit">Edit</button><button class="del">Delete</button></div>`;
        note.querySelector('.del').onclick = () => note.remove();
        note.querySelector('.edit').onclick = function () {
            const p = note.querySelector('p');
            const ta = document.createElement('textarea');
            ta.value = p.textContent;
            ta.rows = 3;
            p.replaceWith(ta);
            this.style.display = 'none';
            const save = document.createElement('button');
            save.className = 'save';
            save.textContent = 'Save';
            save.onclick = () => {
                const newP = document.createElement('p');
                newP.textContent = ta.value;
                ta.replaceWith(newP);
                save.remove();
                note.querySelector('.edit').style.display = 'inline-block';
            };
            note.querySelector('.actions').appendChild(save);
        };
        document.getElementById('t44notes').prepend(note);
        inp.value = '';
    }
    document.getElementById('t44add').onclick = addNote;
}

// ==================== TASK 45: Stopwatch ====================
function task45() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t45{text-align:center;padding:20px}.t45 .display{font-size:55px;font-weight:bold;font-family:'Courier New',monospace;color:#333;margin:20px 0}.t45 button{padding:10px 25px;border:none;border-radius:5px;cursor:pointer;color:#fff;font-size:14px;margin:5px}.t45 .start{background:#2ecc71}.t45 .start:hover{background:#27ae60}.t45 .pause{background:#f39c12}.t45 .pause:hover{background:#e67e22}.t45 .reset{background:#e74c3c}.t45 .reset:hover{background:#c0392b}.t45 .lap{background:#3498db}.t45 .lap:hover{background:#2980b9}.t45 .laps{margin-top:15px;max-height:200px;overflow-y:auto}.t45 .laps div{padding:8px;background:#f9f9f9;margin:3px 0;border-radius:5px;font-family:'Courier New',monospace;font-size:14px}</style>
        <div class="t45">
            <div class="display" id="t45disp">00:00:00.000</div>
            <button class="start" id="t45start">Start</button>
            <button class="pause" id="t45pause">Pause</button>
            <button class="reset" id="t45reset">Reset</button>
            <button class="lap" id="t45lap">Lap</button>
            <div class="laps" id="t45laps"></div>
        </div>`;
    let ms = 0, timer = null, lapCount = 0;
    const disp = document.getElementById('t45disp');
    function fmt(t) {
        const h = String(Math.floor(t / 3600000)).padStart(2, '0');
        const m = String(Math.floor((t % 3600000) / 60000)).padStart(2, '0');
        const s = String(Math.floor((t % 60000) / 1000)).padStart(2, '0');
        const mil = String(t % 1000).padStart(3, '0');
        return `${h}:${m}:${s}.${mil}`;
    }
    document.getElementById('t45start').onclick = () => {
        if (timer) return;
        const start = Date.now() - ms;
        timer = setInterval(() => { ms = Date.now() - start; disp.textContent = fmt(ms); }, 10);
    };
    document.getElementById('t45pause').onclick = () => { clearInterval(timer); timer = null; };
    document.getElementById('t45reset').onclick = () => { clearInterval(timer); timer = null; ms = 0; lapCount = 0; disp.textContent = '00:00:00.000'; document.getElementById('t45laps').innerHTML = ''; };
    document.getElementById('t45lap').onclick = () => { if (timer) { lapCount++; const d = document.createElement('div'); d.textContent = `Lap ${lapCount}: ${fmt(ms)}`; document.getElementById('t45laps').prepend(d); } };
}

// ==================== TASK 46: Filterable Image Gallery ====================
function task46() {
    const area = document.getElementById('taskArea');
    const images = [
        { src: 'https://picsum.photos/200?random=50', cat: 'nature' },
        { src: 'https://picsum.photos/200?random=51', cat: 'nature' },
        { src: 'https://picsum.photos/200?random=52', cat: 'city' },
        { src: 'https://picsum.photos/200?random=53', cat: 'city' },
        { src: 'https://picsum.photos/200?random=54', cat: 'people' },
        { src: 'https://picsum.photos/200?random=55', cat: 'people' },
        { src: 'https://picsum.photos/200?random=56', cat: 'nature' },
        { src: 'https://picsum.photos/200?random=57', cat: 'city' }
    ];
    area.innerHTML = `
        <style>.t46 .filters{display:flex;gap:10px;justify-content:center;margin-bottom:20px;flex-wrap:wrap}.t46 .fbtn{padding:8px 20px;border:2px solid #ddd;border-radius:25px;cursor:pointer;font-size:14px;background:#fff;transition:all 0.3s}.t46 .fbtn:hover{border-color:#3498db}.t46 .fbtn.active{background:#3498db;color:#fff;border-color:#3498db}.t46 .gallery{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}.t46 .gallery img{width:180px;height:180px;object-fit:cover;border-radius:10px;transition:all 0.3s;cursor:pointer}.t46 .gallery img:hover{transform:scale(1.05)}.t46 .gallery img.hide{display:none}</style>
        <div class="t46">
            <div class="filters">
                <button class="fbtn active" data-cat="all">All</button>
                <button class="fbtn" data-cat="nature">Nature</button>
                <button class="fbtn" data-cat="city">City</button>
                <button class="fbtn" data-cat="people">People</button>
            </div>
            <div class="gallery" id="t46gal"></div>
        </div>`;
    const gal = document.getElementById('t46gal');
    images.forEach(img => {
        const el = document.createElement('img');
        el.src = img.src;
        el.alt = img.cat;
        el.dataset.cat = img.cat;
        gal.appendChild(el);
    });
    document.querySelectorAll('.t46 .fbtn').forEach(btn => {
        btn.onclick = function () {
            document.querySelectorAll('.t46 .fbtn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const cat = this.dataset.cat;
            gal.querySelectorAll('img').forEach(img => {
                img.classList.toggle('hide', cat !== 'all' && img.dataset.cat !== cat);
            });
        };
    });
}

// ==================== TASK 47: Collapsible FAQ Section ====================
function task47() {
    const area = document.getElementById('taskArea');
    const faqs = [
        { q: 'What payment methods do you accept?', a: 'We accept Visa, MasterCard, PayPal, and bank transfers. All transactions are encrypted and secure.' },
        { q: 'How long does shipping take?', a: 'Standard shipping takes 5-7 business days. Express shipping is available for 2-3 business days at an additional cost.' },
        { q: 'Can I return a product?', a: 'Yes! We offer a 30-day money-back guarantee. Products must be in original condition. Contact our support team to initiate a return.' },
        { q: 'Do you offer international shipping?', a: 'Yes, we ship to over 50 countries worldwide. International shipping typically takes 10-15 business days.' },
        { q: 'How do I track my order?', a: 'Once your order ships, you will receive an email with a tracking number. You can use it on our website to track your package.' }
    ];
    area.innerHTML = `
        <style>.t47{max-width:600px}.t47 .faq{margin-bottom:8px;border:2px solid #eee;border-radius:8px;overflow:hidden}.t47 .faq-q{padding:15px;background:#f9f9f9;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-weight:bold;color:#333;transition:background 0.3s}.t47 .faq-q:hover{background:#eee}.t47 .faq-a{max-height:0;overflow:hidden;transition:max-height 0.3s ease,padding 0.3s;padding:0 15px;color:#555;line-height:1.6}.t47 .faq.open .faq-a{max-height:200px;padding:15px}.t47 .faq.open .faq-q{background:#3498db;color:#fff}.t47 .icon{transition:transform 0.3s;font-size:18px}.t47 .faq.open .icon{transform:rotate(45deg)}</style>
        <div class="t47">
            ${faqs.map((f, i) => `<div class="faq" id="t47faq${i}"><div class="faq-q" onclick="t47toggle(${i})">${f.q}<span class="icon">+</span></div><div class="faq-a">${f.a}</div></div>`).join('')}
        </div>`;
    window.t47toggle = function (idx) {
        document.querySelectorAll('.t47 .faq').forEach((f, i) => {
            if (i === idx) f.classList.toggle('open');
            else f.classList.remove('open');
        });
    };
}

// ==================== TASK 48: Responsive Dashboard Layout ====================
function task48() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t48 .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:15px;margin-bottom:20px}.t48 .stat{background:#fff;padding:20px;border-radius:10px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.t48 .stat .num{font-size:32px;font-weight:bold;margin-bottom:5px}.t48 .stat .label{color:#888;font-size:13px}.t48 .s1 .num{color:#3498db}.t48 .s2 .num{color:#2ecc71}.t48 .s3 .num{color:#f39c12}.t48 .s4 .num{color:#e74c3c}.t48 .panels{display:grid;grid-template-columns:2fr 1fr;gap:15px}.t48 .panel{background:#fff;padding:20px;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.t48 .panel h3{margin-bottom:15px;color:#333;border-bottom:2px solid #eee;padding-bottom:8px}.t48 table{width:100%;border-collapse:collapse}.t48 th{text-align:left;padding:8px;color:#888;font-size:13px;border-bottom:1px solid #eee}.t48 td{padding:8px;font-size:14px;border-bottom:1px solid #f5f5f5}.t48 .activity{list-style:none}.t48 .activity li{padding:8px 0;border-bottom:1px solid #f5f5f5;font-size:14px;color:#555}.t48 .activity .time{color:#888;font-size:12px}@media(max-width:600px){.t48 .panels{grid-template-columns:1fr}}</style>
        <div class="t48">
            <div class="stats">
                <div class="stat s1"><div class="num">1,254</div><div class="label">Users</div></div>
                <div class="stat s2"><div class="num">$12,430</div><div class="label">Revenue</div></div>
                <div class="stat s3"><div class="num">342</div><div class="label">Orders</div></div>
                <div class="stat s4"><div class="num">18</div><div class="label">Pending</div></div>
            </div>
            <div class="panels">
                <div class="panel">
                    <h3>Recent Orders</h3>
                    <table>
                        <thead><tr><th>Order</th><th>Customer</th><th>Status</th><th>Amount</th></tr></thead>
                        <tbody>
                            <tr><td>#1001</td><td>John Doe</td><td style="color:#2ecc71">Completed</td><td>$120</td></tr>
                            <tr><td>#1002</td><td>Jane Smith</td><td style="color:#f39c12">Pending</td><td>$85</td></tr>
                            <tr><td>#1003</td><td>Bob Wilson</td><td style="color:#2ecc71">Completed</td><td>$240</td></tr>
                            <tr><td>#1004</td><td>Alice Brown</td><td style="color:#e74c3c">Cancelled</td><td>$55</td></tr>
                        </tbody>
                    </table>
                </div>
                <div class="panel">
                    <h3>Recent Activity</h3>
                    <ul class="activity">
                        <li>New user registered<br><span class="time">2 min ago</span></li>
                        <li>Order #1001 completed<br><span class="time">15 min ago</span></li>
                        <li>Payment received<br><span class="time">1 hour ago</span></li>
                        <li>New review posted<br><span class="time">3 hours ago</span></li>
                    </ul>
                </div>
            </div>
        </div>`;
}

// ==================== TASK 49: Form Validation on Submit ====================
function task49() {
    const area = document.getElementById('taskArea');
    area.innerHTML = `
        <style>.t49{max-width:400px}.t49 .fg{margin-bottom:12px}.t49 label{display:block;margin-bottom:4px;font-weight:bold;color:#555;font-size:14px}.t49 input,.t49 select{width:100%;padding:10px;border:2px solid #ddd;border-radius:5px;font-size:14px}.t49 input.err,.t49 select.err{border-color:#e74c3c}.t49 input.ok{border-color:#2ecc71}.t49 .emsg{color:#e74c3c;font-size:12px;margin-top:3px}.t49 button{width:100%;padding:12px;background:#3498db;color:#fff;border:none;border-radius:5px;font-size:16px;cursor:pointer;margin-top:5px}.t49 button:hover{background:#2980b9}.t49 .success{text-align:center;padding:10px;background:#d4edda;color:#155724;border-radius:5px;margin-top:10px;display:none;font-weight:bold}</style>
        <div class="t49">
            <div class="fg"><label>Full Name</label><input type="text" id="t49name"><div class="emsg" id="t49e1"></div></div>
            <div class="fg"><label>Email</label><input type="email" id="t49email"><div class="emsg" id="t49e2"></div></div>
            <div class="fg"><label>Phone (10 digits)</label><input type="text" id="t49phone"><div class="emsg" id="t49e3"></div></div>
            <div class="fg"><label>Password (min 6 chars)</label><input type="password" id="t49pass"><div class="emsg" id="t49e4"></div></div>
            <div class="fg"><label>Gender</label><select id="t49gender"><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select><div class="emsg" id="t49e5"></div></div>
            <button id="t49btn">Register</button>
            <div class="success" id="t49ok">Registration Successful!</div>
        </div>`;
    document.getElementById('t49btn').onclick = function () {
        let valid = true;
        const fields = [
            { id: 't49name', err: 't49e1', check: v => v.trim().length >= 2, msg: 'Name must be at least 2 characters' },
            { id: 't49email', err: 't49e2', check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Enter a valid email' },
            { id: 't49phone', err: 't49e3', check: v => /^\d{10}$/.test(v), msg: 'Phone must be 10 digits' },
            { id: 't49pass', err: 't49e4', check: v => v.length >= 6, msg: 'Password must be at least 6 characters' },
            { id: 't49gender', err: 't49e5', check: v => v !== '', msg: 'Please select a gender' }
        ];
        document.getElementById('t49ok').style.display = 'none';
        fields.forEach(f => {
            const el = document.getElementById(f.id);
            const errEl = document.getElementById(f.err);
            const val = el.value;
            errEl.textContent = '';
            el.classList.remove('err', 'ok');
            if (!f.check(val)) { errEl.textContent = f.msg; el.classList.add('err'); valid = false; }
            else el.classList.add('ok');
        });
        if (valid) document.getElementById('t49ok').style.display = 'block';
    };
}

// ==================== TASK 50: Dynamic Pagination ====================
function task50() {
    const area = document.getElementById('taskArea');
    const allItems = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);
    const perPage = 8;
    let currentPage = 1;
    area.innerHTML = `
        <style>.t50 .items{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-bottom:20px}.t50 .item{padding:20px;background:#fff;border-radius:8px;text-align:center;box-shadow:0 2px 5px rgba(0,0,0,0.08);font-size:14px;color:#333}.t50 .pag{display:flex;justify-content:center;gap:5px;flex-wrap:wrap}.t50 .pag button{padding:8px 14px;border:2px solid #ddd;border-radius:5px;cursor:pointer;background:#fff;font-size:14px;transition:all 0.2s}.t50 .pag button:hover{border-color:#3498db}.t50 .pag button.active{background:#3498db;color:#fff;border-color:#3498db}.t50 .pag button:disabled{opacity:0.4;cursor:default}.t50 .info{text-align:center;margin-top:10px;color:#888;font-size:13px}</style>
        <div class="t50">
            <div class="items" id="t50items"></div>
            <div class="pag" id="t50pag"></div>
            <div class="info" id="t50info"></div>
        </div>`;
    function render() {
        const totalPages = Math.ceil(allItems.length / perPage);
        const start = (currentPage - 1) * perPage;
        const pageItems = allItems.slice(start, start + perPage);
        document.getElementById('t50items').innerHTML = pageItems.map(item => `<div class="item">${item}</div>`).join('');
        let pagHTML = `<button ${currentPage === 1 ? 'disabled' : ''} onclick="t50go(${currentPage - 1})">&laquo; Prev</button>`;
        for (let i = 1; i <= totalPages; i++) {
            pagHTML += `<button class="${i === currentPage ? 'active' : ''}" onclick="t50go(${i})">${i}</button>`;
        }
        pagHTML += `<button ${currentPage === totalPages ? 'disabled' : ''} onclick="t50go(${currentPage + 1})">Next &raquo;</button>`;
        document.getElementById('t50pag').innerHTML = pagHTML;
        document.getElementById('t50info').textContent = `Showing ${start + 1}-${Math.min(start + perPage, allItems.length)} of ${allItems.length} items`;
    }
    window.t50go = function (page) { currentPage = page; render(); };
    render();
}
