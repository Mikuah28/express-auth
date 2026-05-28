import connection from "../database.js";

export async function getProfiles(req, res) {

    const userId = req.user.id;

    const [profiles] = await connection.query(
        `select id, username, email from users where id = ${userId}`
    );
    if (profiles.length === 0) {
        res.status(404).json({
            "message": "user not found",
            "ok": false
        });
    }

    res.status(200).json({
        "message": "success!",
        "data": profiles,
        "ok": true
    });
}