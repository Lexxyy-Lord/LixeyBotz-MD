import { applyDailyLimit } from '../../lib/premium.js'

let handler = m => m
handler.before = async function (m) {
  applyDailyLimit(global.db?.data?.users?.[m.sender])
}

export default handler
