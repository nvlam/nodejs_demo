const express = require('express');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const app = express();

app.set('view-engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: false }));

// Mảng lưu trữ user tạm thời (khi reset server sẽ mất dữ liệu)
const users = [];

// Route Trang chủ
app.get('/', (req, res) => {
    res.send('<h1>Trang chủ</h1><a href="/login">Đăng nhập</a> hoặc <a href="/register">Đăng ký</a>');
});

// ROUTE ĐĂNG KÝ
app.get('/register', (req, res) => {
    res.render('register.ejs');
});

app.post('/register', async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        users.push({
            id: Date.now().toString(),
            name: req.body.name,
            password: hashedPassword
        });
        res.redirect('/login');
    } catch {
        res.redirect('/register');
    }
});

// ROUTE ĐĂNG NHẬP
app.get('/login', (req, res) => {
    res.render('login.ejs');
});

app.post('/login', async (req, res) => {
    const user = users.find(u => u.name === req.body.name);
    if (user == null) {
        return res.send('Không tìm thấy người dùng!');
    }
    try {
        if (await bcrypt.compare(req.body.password, user.password)) {
            res.send('Đăng nhập thành công! Chào ' + user.name);
        } else {
            res.send('Sai mật khẩu!');
        }
    } catch {
        res.status(500).send();
    }
});

app.listen(3000, () => console.log('Server chạy tại http://localhost:3000'));
