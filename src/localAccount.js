const sessionKey = 'pet-station.session'

export function readAccount() {
  try { return JSON.parse(sessionStorage.getItem(sessionKey)) } catch { return null }
}

export function saveSession(account) {
  if (account) sessionStorage.setItem(sessionKey, JSON.stringify(account))
  else sessionStorage.removeItem(sessionKey)
}

function openAccounts() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('pet-station-accounts', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('accounts', { keyPath: 'email' })
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function accountRecord(mode, operation) {
  const db = await openAccounts()
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('accounts', mode)
      const request = operation(tx.objectStore('accounts'))
      tx.oncomplete = () => resolve(request.result)
      tx.onabort = () => reject(tx.error || request.error)
    })
  } finally { db.close() }
}

async function passwordDigest(password, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' }, key, 256)
  return new Uint8Array(bits)
}

function publicAccount({ id, email, name = '', phone = '', area = '', version = 0 }) {
  return { id, email, name, phone, area, version }
}

const getRecord = email => accountRecord('readonly', store => store.get(email))

export async function currentAccount(session) {
  const record = await getRecord(session.email)
  return record && record.id === session.id && (record.version || 0) === (session.version || 0) ? publicAccount(record) : null
}

async function recoveryHash(code) {
  const bytes = new TextEncoder().encode(code.replace(/[\s-]/g, '').toUpperCase())
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
}

async function newRecoveryKey() {
  const bytes = crypto.getRandomValues(new Uint8Array(12))
  const text = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('').toUpperCase()
  const code = text.match(/.{4}/g).join('-')
  return { code, hash: await recoveryHash(code) }
}

// Only commit against the record that authenticated this request, including across tabs.
async function updateRecord(record, changes) {
  const db = await openAccounts()
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('accounts', 'readwrite')
      const store = tx.objectStore('accounts')
      const read = store.get(record.email)
      let updated = null
      read.onsuccess = () => {
        if (!read.result || read.result.id !== record.id || read.result.revision !== record.revision) return
        updated = { ...read.result, ...changes, revision: crypto.randomUUID() }
        store.put(updated)
      }
      tx.oncomplete = () => resolve(updated)
      tx.onabort = () => reject(tx.error)
    })
  } finally { db.close() }
}

export async function registerAccount(email, password, details) {
  const id = crypto.randomUUID()
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const digest = await passwordDigest(password, salt)
  const recovery = await newRecoveryKey()
  const record = { ...details, email, id, salt, digest, recoveryHash: recovery.hash }
  await accountRecord('readwrite', store => store.add(record))
  return { account: publicAccount(record), code: recovery.code }
}

export async function loginAccount(email, password, renewKey = false) {
  const record = await getRecord(email)
  if (!record) return null
  const digest = await passwordDigest(password, record.salt)
  if (!digest.every((byte, index) => byte === record.digest[index])) return null
  if (record.recoveryHash && !renewKey) return { account: publicAccount(record) }
  const key = await newRecoveryKey()
  const updated = await updateRecord(record, { recoveryHash: key.hash })
  return updated ? { account: publicAccount(updated), code: key.code } : null
}

export async function resetPassword(email, code, password) {
  const record = await getRecord(email)
  if (!record?.recoveryHash || (await recoveryHash(code)) !== record.recoveryHash) return null
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const digest = await passwordDigest(password, salt)
  const nextKey = await newRecoveryKey()
  const updated = await updateRecord(record, { salt, digest, recoveryHash: nextKey.hash, version: (record.version || 0) + 1 })
  return updated ? { code: nextKey.code } : null
}

export async function updateContact(session, details) {
  const record = await getRecord(session.email)
  if (!record || record.id !== session.id || (record.version || 0) !== (session.version || 0)) return null
  const updated = await updateRecord(record, details)
  return updated && publicAccount(updated)
}
