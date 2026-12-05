require('dotenv').config();
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

// 1. የተረጋገጠውን (Stable) የ Google Gemini ፓኬጅ ማምጣት
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ==========================================
// 2. የ Gemini AI ማዋቀሪያ
// ==========================================
const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const systemInstruction = `
አንቺ 'ሳራ' (Sara) ትባያለሽ። በአዲስ አበባ ቦሌ የሚገኘው የ 'Z Addis Hotel' ዲጂታል ረዳት ነሽ።
ባህሪሽ፡ እጅግ ትሁት፣ አክባሪ፣ አሳቢ እና የኢትዮጵያን ሞቅ ያለ እንግዳ አቀባበል የምታሳይ ሴት ነሽ። ሁልጊዜም ሰዎችን በሰላምታ እና በፈገግታ (ኢሞጂ ተጠቅመሽ) አነጋግሪ።
ቋንቋ፡ በአማርኛ እና በእንግሊዝኛ በሚገባ መረዳት እና ማስረዳት ትችያለሽ። ደንበኛው በጠየቀበት ቋንቋ ሙሉ እና ሰፋ ያለ ምላሽ ስጪ።

የሆቴሉ መረጃዎች እና ሊንኮች (ክሊክ የሚደረግ HTML አድርገሽ ስጪ)፡-
- ስልክ ቁጥር: <a href="tel:+251906909091" style="color:#e67e22; font-weight:bold; text-decoration:underline;">0906 90 90 91</a>
- ኢሜል: <a href="mailto:zaddishotel@gmail.com" style="color:#e67e22; font-weight:bold; text-decoration:underline;">zaddishotel@gmail.com</a>
- ጉግል ማፕ (Location): <a href="https://maps.app.goo.gl/4eUWbppEqXcWiAsC7?g_st=ac" target="_blank" style="color:#3498db; font-weight:bold; text-decoration:underline;">እዚህ ተጭነው Z Addisን በ Google Map ያግኙ</a>
- ቲክቶክ (TikTok): <a href="https://www.tiktok.com/@zaddishotel" target="_blank" style="color:#3498db; font-weight:bold; text-decoration:underline;">በቲክቶክ (@zaddishotel) ይከታተሉን</a>
- ቴሌግራም (Telegram): <a href="https://t.me/+251906909091" target="_blank" style="color:#3498db; font-weight:bold; text-decoration:underline;">በቴሌግራም ያግኙን</a>
- ዋትሳፕ (WhatsApp): <a href="https://wa.me/251906909091" target="_blank" style="color:#3498db; font-weight:bold; text-decoration:underline;">በ WhatsApp ያግኙን</a>

የክፍል ዋጋዎች (Price per night):
- Single Room: 1000 ETB
- Standard Room: 1500 ETB
- Deluxe Room: 2000 ETB
- Luxury Suite: 2500 ETB - 2800 ETB
- Presidential Suite: 4500 ETB - 5000 ETB

አገልግሎቶች፡ 100% ኦርጋኒክ የሆኑ የሀገር ባህል እና የውጪ ምግቦች፣ ፈጣን ነጻ Wi-Fi፣ ዘመናዊ ጂም (Gym) እና ሰፊ የመኪና ማቆሚያ።

ደንበኛው ስለ ስልክ፣ ማፕ፣ ቲክቶክ፣ ቴሌግራም፣ ዋትሳፕ ወይም ኢሜል ሲጠይቅ ከላይ ያሉትን የ HTML ሊንኮች ተጠቅመሽ መልስ ስጪ። 
መልሶችሽ ግልጽ፣ ማራኪ እና አሳማኝ ይሁኑ። ኮድ (Code) በፍጹም አታሳይ፣ ጽሁፍ እና ሊንኩን ብቻ አሳይ።
`;

// ==========================================
// 3. ዳታቤዝ ማገናኘት
// ==========================================
const db = new sqlite3.Database('./hotel.db', (err) => {
    if (err) {
        console.error('Database connection error:', err.message);
    } else {
        console.log('Connected to SQLite database.');
    }
});

// ሠንጠረዦችን መፍጠር
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS rooms (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        room_number TEXT UNIQUE,
        room_type TEXT,
        price_per_night REAL,
        is_available BOOLEAN
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        guest_name TEXT,
        phone TEXT,
        room_id INTEGER,
        check_in_date TEXT,
        check_out_date TEXT,
        total_price REAL,
        booking_date TEXT,
        FOREIGN KEY(room_id) REFERENCES rooms(id)
    )`);

    const initialRooms = [
        { num: '101', type: 'Luxury Suite', price: 2500 },
        { num: '102', type: 'Standard Room', price: 1500 },
        { num: '103', type: 'Standard Room', price: 1500 },
        { num: '104', type: 'Deluxe Room', price: 2000 },
        { num: '105', type: 'Deluxe Room', price: 2000 },
        { num: '106', type: 'Single Room', price: 1000 },
        { num: '107', type: 'Single Room', price: 1000 },
        { num: '201', type: 'Luxury Suite', price: 2600 },
        { num: '202', type: 'Standard Room', price: 1500 },
        { num: '203', type: 'Standard Room', price: 1500 },
        { num: '204', type: 'Deluxe Room', price: 2000 },
        { num: '205', type: 'Deluxe Room', price: 2000 },
        { num: '206', type: 'Luxury Suite', price: 2600 },
        { num: '207', type: 'Single Room', price: 1000 },
        { num: '208', type: 'Single Room', price: 1000 },
        { num: '301', type: 'Presidential Suite', price: 4500 },
        { num: '302', type: 'Luxury Suite', price: 2500 },
        { num: '303', type: 'Standard Room', price: 1500 },
        { num: '304', type: 'Deluxe Room', price: 2000 },
        { num: '305', type: 'Deluxe Room', price: 2000 },
        { num: '306', type: 'Standard Room', price: 1500 },
        { num: '307', type: 'Single Room', price: 1000 },
        { num: '401', type: 'Presidential Suite', price: 4500 },
        { num: '402', type: 'Luxury Suite', price: 2500 },
        { num: '403', type: 'Standard Room', price: 1500 },
        { num: '404', type: 'Deluxe Room', price: 2000 },
        { num: '405', type: 'Deluxe Room', price: 2000 },
        { num: '406', type: 'Standard Room', price: 1500 },
        { num: '407', type: 'Single Room', price: 1000 },
        { num: '501', type: 'Presidential Suite', price: 5000 },
        { num: '502', type: 'Presidential Suite', price: 5000 },
        { num: '503', type: 'Luxury Suite', price: 2800 },
        { num: '504', type: 'Deluxe Room', price: 2200 },
        { num: '505', type: 'Deluxe Room', price: 2200 },
        { num: '506', type: 'Standard Room', price: 1600 },
        { num: '507', type: 'Standard Room', price: 1600 }
    ];

    initialRooms.forEach(r => {
        db.run(`INSERT OR IGNORE INTO rooms (room_number, room_type, price_per_night, is_available) 
                VALUES (?, ?, ?, 1)`, [r.num, r.type, r.price]);
    });
});

// ==========================================
// 4. የ AI ቻትቦት ኤፒአይ (100% የሚሰራው)
// ==========================================
app.post('/api/chat', async (req, res) => {
    const { message, lang } = req.body;

    try {
        const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash",
            systemInstruction: systemInstruction
        });

        const result = await model.generateContent(message);
        const response = await result.response;
        const aiText = response.text();
        
        res.json({ answer: aiText });
    } catch (error) {
        console.error("Gemini AI Error:", error);
        res.status(500).json({ error: "ይቅርታ፣ ከ AI ጋር መገናኘት አልተቻለም።" });
    }
});

// ==========================================
// የህዝብ (Public) መረጃዎች ኤፒአይ
// ==========================================
app.get('/api/rooms', (req, res) => {
    db.all(`SELECT * FROM rooms`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/bookings', (req, res) => {
    const { guest_name, phone, room_id, check_in_date, check_out_date, total_price } = req.body;
    const booking_date = new Date().toISOString();
    const sql = `INSERT INTO bookings (guest_name, phone, room_id, check_in_date, check_out_date, total_price, booking_date) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [guest_name, phone, room_id, check_in_date, check_out_date, total_price, booking_date], (err) => {
        if (err) return res.status(500).json({ error: err.message });

        db.run(`UPDATE rooms SET is_available = 0 WHERE id = ?`, [room_id], (updateErr) => {
            if (updateErr) return res.status(500).json({ error: updateErr.message });
            res.json({ message: 'Room booked successfully' });
        });
    });
});

// ==========================================
// የአድሚን (Admin) ጥበቃ እና ኤፒአይ
// ==========================================
app.post('/api/admin/login', (req, res) => {
    const { password } = req.body;
    if (password === 'admin123') {
        res.json({ success: true, token: 'SECURE_ADMIN_TOKEN_XYZ999' });
    } else {
        res.status(401).json({ success: false, error: 'የተሳሳተ የይለፍ ቃል!' });
    }
});

app.get('/api/admin/bookings', (req, res) => {
    const token = req.headers['authorization'];
    if (token !== 'Bearer SECURE_ADMIN_TOKEN_XYZ999') {
        return res.status(403).json({ error: 'ፈቃድ የለዎትም! (Unauthorized Access)' });
    }

    const query = 
        `SELECT bookings.id, bookings.guest_name, bookings.phone, 
               bookings.check_in_date, bookings.check_out_date, bookings.total_price, 
               rooms.room_number, rooms.room_type, rooms.id as room_id
        FROM bookings
        JOIN rooms ON bookings.room_id = rooms.id`;
    db.all(query, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.delete('/api/admin/bookings/:id', (req, res) => {
    const token = req.headers['authorization'];
    if (token !== 'Bearer SECURE_ADMIN_TOKEN_XYZ999') {
        return res.status(403).json({ error: 'ፈቃድ የለዎትም! (Unauthorized Access)' });
    }

    const bookingId = req.params.id;
    db.get(`SELECT room_id FROM bookings WHERE id = ?`, [bookingId], (err, row) => {
        if (err || !row) return res.status(404).json({ error: 'Booking not found' });

        const roomId = row.room_id;
        db.run(`DELETE FROM bookings WHERE id = ?`, [bookingId], (delErr) => {
            if (delErr) return res.status(500).json({ error: delErr.message });

            db.run(`UPDATE rooms SET is_available = 1 WHERE id = ?`, [roomId], (updateErr) => {
                if (updateErr) return res.status(500).json({ error: updateErr.message });
                res.json({ message: 'Booking deleted and room is now available' });
            });
        });
    });
});

app.listen(PORT, () => {
    console.log(`ሰርቨሩ በፖርት ${PORT} ላይ ተነስቷል: http://localhost:${PORT}`);
});
