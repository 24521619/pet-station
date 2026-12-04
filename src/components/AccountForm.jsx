import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Copy, Eye, EyeOff, KeyRound } from 'lucide-react'
import { loginAccount, registerAccount, resetPassword, updateContact } from '../localAccount'
import { AreaOptions } from './AreaOptions'
import { photo } from '../data'

export const accountRoutes = {
  login: '#dang-nhap', register: '#dang-ky', reset: '#quen-mat-khau',
  recovery: '#ma-khoi-phuc', details: '#thong-tin-tai-khoan',
}
const titles = {
  login: 'Đăng nhập', register: 'Tạo tài khoản', reset: 'Đặt lại mật khẩu',
  recovery: 'Cấp mã khôi phục mới', details: 'Thông tin tài khoản',
}
const descriptions = {
  login: 'Đăng nhập để xem lịch hẹn, hồ sơ và những món đồ bé yêu thích.',
  register: 'Lưu thông tin một lần để lần đặt lịch sau nhanh hơn.',
  reset: 'Dùng email và mã khôi phục bạn đã lưu khi tạo tài khoản trên trình duyệt này.',
  recovery: 'Nhập mật khẩu hiện tại để thay mã khôi phục cũ bằng một mã mới.',
  details: 'Thông tin này sẽ được điền sẵn khi bạn đặt lịch hoặc đặt hàng.',
}

export function validPhone(value) {
  return /^(?:0|\+84)[1-9]\d{8,9}$/.test(value.replace(/[\s().-]/g, ''))
}

function PasswordField({ field, label, error, newPassword }) {
  const [shown, setShown] = useState(false)
  return <div className="auth-field">
    <label htmlFor={'auth-' + field}>{label}</label>
    <div className="secret-field">
      <input id={'auth-' + field} name={field} type={shown ? 'text' : 'password'} required
        autoComplete={newPassword ? 'new-password' : 'current-password'} aria-invalid={!!error}
        aria-describedby={error ? field + '-error' : newPassword && field === 'password' ? 'password-hint' : undefined} />
      <button type="button" aria-pressed={shown} aria-label={(shown ? 'Ẩn ' : 'Hiện ') + label.toLowerCase()} onClick={() => setShown(!shown)}>{shown ? <EyeOff size={17} /> : <Eye size={17} />}</button>
    </div>
    {error ? <small id={field + '-error'} className="field-error">{error}</small> : newPassword && field === 'password' && <small id="password-hint">Dùng ít nhất 8 ký tự.</small>}
  </div>
}

export function AccountForm({ mode, account, finish, guest, activitySummary }) {
  const showWelcomePhoto = mode === 'register' || mode === 'login'
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const [copied, setCopied] = useState(false)
  const [transfer, setTransfer] = useState(false)
  const [stored, setStored] = useState(false)
  const active = useRef(false)
  const heading = useRef(null)
  const contact = mode === 'register' || mode === 'details'
  const newPassword = mode === 'register' || mode === 'reset'
  useEffect(() => { active.current = true; return () => { active.current = false } }, [])
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [mode, receipt])

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    const email = (fields.email || account?.email || '').trim().toLowerCase()
    const details = { name: fields.name?.trim(), phone: fields.phone?.trim(), area: fields.area }
    const issues = {}
    if (contact && !details.name) issues.name = 'Nhập họ tên của bạn.'
    if (form.elements.email && (!email || !form.elements.email.validity.valid)) issues.email = 'Nhập địa chỉ email hợp lệ.'
    if (contact && !validPhone(details.phone)) issues.phone = 'Nhập số điện thoại Việt Nam, ví dụ 0901 234 567.'
    if (contact && !details.area) issues.area = 'Chọn khu vực bạn sinh sống.'
    if (mode === 'reset' && !fields.code.trim()) issues.code = 'Nhập mã khôi phục đã lưu.'
    if (mode !== 'details' && !fields.password) issues.password = 'Nhập mật khẩu của bạn.'
    else if (newPassword && fields.password.length < 8) issues.password = 'Mật khẩu cần có ít nhất 8 ký tự.'
    if (newPassword && (!fields.confirm || fields.confirm !== fields.password)) issues.confirm = 'Nhập lại đúng mật khẩu mới.'
    setErrors(issues)
    if (Object.keys(issues).length) {
      form.elements[Object.keys(issues)[0]].focus()
      return
    }
    setBusy(true)
    try {
      let result
      if (mode === 'register') result = await registerAccount(email, fields.password, details)
      else if (mode === 'reset') result = await resetPassword(email, fields.code, fields.password)
      else if (mode === 'details') result = { account: await updateContact(account, details) }
      else result = await loginAccount(email, fields.password, mode === 'recovery')
      if (!active.current) return
      if (result?.code) setReceipt(result)
      else if (result?.account) finish(result.account)
      else setErrors({ form: mode === 'reset' ? 'Email hoặc mã khôi phục chưa đúng. Hãy dùng mã gần nhất.' : mode === 'details' ? 'Thông tin tài khoản đã thay đổi. Hãy đăng nhập lại.' : 'Email hoặc mật khẩu chưa đúng.' })
    } catch (err) {
      if (active.current) setErrors(err?.name === 'ConstraintError' ? { email: 'Email này đã có tài khoản. Bạn có thể đăng nhập hoặc đặt lại mật khẩu.' } : { form: 'Trình duyệt chưa lưu được thay đổi. Vui lòng thử lại.' })
    } finally { if (active.current) setBusy(false) }
  }

  function field(name, label, options = {}) {
    const { select, ...props } = options
    const attributes = { name, id: 'auth-' + name, required: true, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? name + '-error' : undefined, ...props }
    return <div className="auth-field"><label htmlFor={attributes.id}>{label}</label>
      {select ? <select {...attributes}><option value="">Chọn khu vực</option><AreaOptions /></select> : <input {...attributes} />}
      {errors[name] && <small className="field-error" id={name + '-error'}>{errors[name]}</small>}
    </div>
  }

  return <main id="noi-dung" tabIndex="-1" className="account-page container">
    <a href="#trang-chu" className="account-back"><ArrowLeft size={16} />Trang chủ</a>
    <div className="account-sheet" data-illustrated={showWelcomePhoto && !receipt ? true : undefined}><div className="account-panel">
      {receipt ? <>
        <KeyRound size={29} className="account-key-icon" />
        <h1 ref={heading} tabIndex="-1">{mode === 'reset' ? 'Đã đặt lại mật khẩu' : 'Lưu mã khôi phục'}</h1>
        <p>Dùng mã này nếu bạn quên mật khẩu. Hãy lưu ở nơi riêng trước khi tiếp tục.</p>
        <div className="recovery-code"><code>{receipt.code}</code><button type="button" aria-label="Sao chép mã khôi phục" onClick={async () => {
          try { await navigator.clipboard.writeText(receipt.code); setCopied(true) } catch { setErrors({ form: 'Hãy chọn và sao chép mã bằng tay.' }) }
        }}>{copied ? <Check size={18} /> : <Copy size={18} />}</button></div>
        {copied && <small role="status">Đã sao chép mã.</small>}
        <label className="save-code"><input type="checkbox" checked={stored} onChange={e => setStored(e.target.checked)} />Tôi đã lưu mã khôi phục.</label>
        {mode === 'register' && activitySummary && <label className="save-code"><input type="checkbox" checked={transfer} onChange={e => setTransfer(e.target.checked)} /><span>Chuyển dữ liệu khách trên máy này vào tài khoản của tôi ({activitySummary}).</span></label>}
        {errors.form && <p role="alert">{errors.form}</p>}
        <button className="button primary" disabled={!stored || busy} onClick={async () => {
          if (!receipt.account) { window.location.hash = accountRoutes.login; return }
          setBusy(true)
          try { await finish(receipt.account, transfer) }
          catch { setErrors({ form: 'Chưa chuyển được dữ liệu. Hãy thử lại hoặc bỏ chọn để tiếp tục với dữ liệu ở hồ sơ khách.' }) }
          finally { if (active.current) setBusy(false) }
        }}>{mode === 'reset' ? 'Đăng nhập với mật khẩu mới' : 'Tiếp tục'}<ArrowRight size={16} /></button>
      </> : <>
        <h1 ref={heading} tabIndex="-1">{titles[mode]}</h1>
        <p>{descriptions[mode]}</p>
        <form className="account-form" noValidate onSubmit={submit} onChange={e => {
          const name = e.target.name
          setErrors(prev => ({ ...prev, [name]: '', form: '' }))
        }}>
          {contact && field('name', 'Họ và tên', { autoComplete: 'name', maxLength: 80, defaultValue: account?.name, placeholder: 'Nguyễn Minh Anh' })}
          {mode !== 'recovery' && field('email', 'Email', { type: 'email', autoComplete: 'username', readOnly: mode === 'details', defaultValue: account?.email, placeholder: 'ban@example.com' })}
          {contact && <div className="two-fields">
            {field('phone', 'Số điện thoại', { type: 'tel', autoComplete: 'tel', maxLength: 22, defaultValue: account?.phone, placeholder: '0901 234 567' })}
            {field('area', 'Khu vực tại TP.HCM', { select: true, defaultValue: account?.area || '' })}
          </div>}
          {mode === 'reset' && field('code', 'Mã khôi phục', { autoComplete: 'off', spellCheck: false, maxLength: 48, placeholder: 'XXXX-XXXX-XXXX-XXXX-XXXX-XXXX' })}
          {mode === 'reset' && <details className="code-help"><summary>Tôi chưa có mã khôi phục</summary>
            <p>Nếu còn nhớ mật khẩu, hãy đăng nhập và chọn Tài khoản → Cấp mã khôi phục mới. Tài khoản tạo ở phiên bản cũ sẽ nhận mã ở lần đăng nhập tiếp theo. Để đặt lại mật khẩu đã quên, bạn cần mã đã lưu trên cùng trình duyệt.</p></details>}
          {mode !== 'details' && <PasswordField field="password" label={mode === 'reset' ? 'Mật khẩu mới' : 'Mật khẩu'} newPassword={newPassword} error={errors.password} />}
          {newPassword && <PasswordField field="confirm" label="Xác nhận mật khẩu" newPassword error={errors.confirm} />}
          {mode === 'login' && <a className="text-link forgot-link" href={accountRoutes.reset}>Quên mật khẩu?</a>}
          {errors.form && <div className="form-error" role="alert">{errors.form}</div>}
          <button className="button primary" disabled={busy}>{busy ? 'Đang lưu…' : mode === 'details' ? 'Lưu thông tin' : titles[mode]}<ArrowRight size={16} /></button>
          <small className="account-local">Tài khoản và lịch hẹn được lưu trong trình duyệt này.</small>
        </form>
        {!account && <div className="auth-switch">{mode === 'login' ? <>Chưa có tài khoản? <a href={accountRoutes.register}>Đăng ký</a></> : <a href={accountRoutes.login}>Quay lại đăng nhập</a>}
          {mode === 'login' && <button type="button" onClick={guest}>Tiếp tục với tư cách khách</button>}</div>}
      </>}
    </div><div className="account-photo">
      {showWelcomePhoto ? <picture>
        <source media="(max-width: 680px)" srcSet={photo('account-welcome-small')} />
        {mode === 'register' && <source media="(max-width: 1050px)" srcSet={photo('account-welcome-tall')} />}
        <img className="account-illustration" src={photo('account-welcome')} width="960" height="1440" alt="" />
      </picture> : <img src={photo('hero')} alt="" />}
    </div></div>
  </main>
}
