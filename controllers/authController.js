import jwt from 'jsonwebtoken';
import connection from '../database.js';

export async function Login(req, res) {
    // 1. email dan password wajib di isi
    if (!req.body.email || !req.body.password) {
        res.json({
            "massage": "email dan password wajib di isi",
            "ok": false
        })
    }

    // 2. cari user berdasarkan email
    const [users] = await connection.query(
        `select * from users where email = '${req.body.email}'`,
    )

    if (!users.length) {
        res.status(400).json({
            "massage": "gagal login",
            "ok": false
        })
    }

    // 3. cek password benar/salah
    if (req.body.password != users[0].password) {
        res.json({
            "massage": "password salah",
            "ok": false
        })
    }

    // 4. generate token
    const payload = {
        id: users[0].id,
        email: users[0].username,
    }

    const token = jwt.sign(payload, 'supersecret', {
        expiresIn: '1d'
    })

    res.json({
        "massage"   : "success!",
        "token"     : token
    })
}