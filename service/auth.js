const jwt = require("jsonwebtoken")
const secret = "Salman@230$Salita"

function setUser(user) {
    // return sessionIDToUserMap.set(sessionID, user)
    try {
        return jwt.sign({
            id: user._id,
            email: user.email
        }, secret)

    }
    catch {
        return null
    }
}
function getUser(token) {
    // return sessionIDToUserMap.get(sessionID)
    if (!token) return null
    return jwt.verify(token, secret)
}

module.exports = { getUser, setUser }