import jwt from 'jsonwebtoken'

export function jwtMiddleware(req, res, next) {
    // 1. cek token ada atau tidak
    const token = req.headers['authorization']
    if (!token) {
        res.status(400).json({
            "message": "Unauthorized"
        })
    }

    // 2. verify token
    const tokenTrimmed = token.split(' ')[1]
    jwt.verify(tokenTrimmed, 'supersecret', (err, decoded) => {
        if (err) {
            res.status(400).json({
                "message": "Unauthorized"
            })
        }
        req.user = decoded
        next()
    })

    // 3. kalo berhasil, lanjut...
}