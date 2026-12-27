import { expirePremium } from '../../lib/premium.js'

let handler = m => m

handler.before = async function (m) {
    const user = global.db?.data?.users?.[m.sender]
    expirePremium(user)
}

export default handler
