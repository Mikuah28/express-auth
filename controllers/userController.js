import connection from "../database.js";


export async function getUsers(req, res) {
    // 1. ngequery data user
    const [users] = await connection.query(
        'select id, username, email from users'
    )

    // 2.ngeresponse ke client
    res.status(200).json({
        "massage"   : "success!",
        "data"      : users,
        "ok"        : true
    })
}

export async function createUser(req, res) {
    const { username, email, password } = req.body;

    if (!username) return res.status(400).json({ ok: false, message: "Username harus diisi!" });
    if (!email) return res.status(400).json({ ok: false, message: "Email harus diisi!" });
    if (!password) return res.status(400).json({ ok: false, message: "Password harus diisi!" });

    const [result] = await connection.execute(
        "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
        [username, email, password]
    );

    res.json({
        ok: true,
        message: `User dengan username ${username} berhasil dibuat!`,
        insertId: result.insertId
    });
}

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const [users] = await connection.execute(
            "SELECT * FROM users WHERE id = ?", [id]
        );

        if (!users.length) return res.status(404).json({ ok: false, message: "User tidak ditemukan!" });

        await connection.execute(
            "DELETE FROM users WHERE id = ?",
            [id]
        );

        res.json({
            ok: true,
            message: `User dengan id ${id} berhasil dihapus!`
        });
    } catch (error) {
        res.status(500).json({ ok: false, message: error.message });
    }
};


export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, email, password } = req.body;

        const [users] = await connection.execute(
            "SELECT * FROM users WHERE id = ?", [id]
        );

        if (!users.length) return res.status(404).json({ ok: false, message: "User tidak ditemukan!" });

        const updatedUsername = username || users[0].username;
        const updatedEmail = email || users[0].email;
        const updatedpassword = password || users[0].password;

        await connection.execute(
            "UPDATE users SET username = ?, email = ?, password = ? WHERE id = ?",
            [updatedUsername, updatedEmail, updatedpassword, id]
        );

        res.json({
            ok: true,
            message: `User dengan id ${id} berhasil diupdate!`
        });
    } catch (error) {
        res.status(500).json({ ok: false, message: error.message });
    }
};