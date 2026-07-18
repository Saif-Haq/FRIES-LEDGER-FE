import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api, mediaUrl } from '../api'
import { useAuth } from '../auth/AuthContext'
import Layout from '../components/Layout'

const SPICE = ['mild', 'medium', 'hot', 'extra_hot']
const CRISP = ['soft', 'medium', 'crispy', 'extra_crispy']

const empty = {
  spotName: '',
  area: '',
  friesType: '',
  spiceLevel: 'medium',
  crispiness: 'crispy',
  rating: 5,
  pricePkr: '',
  sauce: '',
  notes: '',
}

export default function FriesForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { token } = useAuth()
  const [form, setForm] = useState(empty)
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(isEdit)

  useEffect(() => {
    if (!isEdit) return
    let cancelled = false
    api
      .getOne(id)
      .then((log) => {
        if (cancelled) return
        setForm({
          spotName: log.spotName || '',
          area: log.area || '',
          friesType: log.friesType || '',
          spiceLevel: log.spiceLevel || 'medium',
          crispiness: log.crispiness || 'crispy',
          rating: log.rating ?? 5,
          pricePkr: log.pricePkr ?? '',
          sauce: log.sauce || '',
          notes: log.notes || '',
        })
        setPreview(log.imageUrl || '')
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [id, isEdit])

  const setField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
  }

  const onFile = (e) => {
    const file = e.target.files?.[0]
    setImage(file || null)
    if (file) setPreview(URL.createObjectURL(file))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')

    if (!isEdit && !image) {
      setError('A fries photo is required')
      setBusy(false)
      return
    }

    const fd = new FormData()
    Object.entries(form).forEach(([key, value]) => {
      if (value !== '' && value != null) fd.append(key, value)
    })
    if (image) fd.append('image', image)

    try {
      if (isEdit) {
        await api.update(id, fd, token)
        navigate('/mine')
      } else {
        await api.create(fd, token)
        navigate('/')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return (
      <Layout>
        <p className="status">Loading log…</p>
      </Layout>
    )
  }

  return (
    <Layout>
      <section className="auth-panel auth-panel--wide">
        <h1>{isEdit ? 'Edit log' : 'Log fries'}</h1>
        <p className="lede">
          {isEdit
            ? 'Update the details or swap the photo.'
            : 'Capture the plate. The city timeline will show it.'}
        </p>

        <form className="form form--grid" onSubmit={onSubmit}>
          <label>
            Spot name
            <input
              value={form.spotName}
              onChange={setField('spotName')}
              required
              placeholder="Salt'n Pepper"
            />
          </label>
          <label>
            Area
            <input
              value={form.area}
              onChange={setField('area')}
              required
              placeholder="Gulberg"
            />
          </label>
          <label>
            Fries type
            <input
              value={form.friesType}
              onChange={setField('friesType')}
              required
              placeholder="masala / shoestring"
            />
          </label>
          <label>
            Rating (1–5)
            <input
              type="number"
              min={1}
              max={5}
              value={form.rating}
              onChange={setField('rating')}
              required
            />
          </label>
          <label>
            Spice
            <select value={form.spiceLevel} onChange={setField('spiceLevel')}>
              {SPICE.map((s) => (
                <option key={s} value={s}>
                  {s.replace('_', ' ')}
                </option>
              ))}
            </select>
          </label>
          <label>
            Crispiness
            <select value={form.crispiness} onChange={setField('crispiness')}>
              {CRISP.map((s) => (
                <option key={s} value={s}>
                  {s.replace('_', ' ')}
                </option>
              ))}
            </select>
          </label>
          <label>
            Price (PKR)
            <input
              type="number"
              min={0}
              value={form.pricePkr}
              onChange={setField('pricePkr')}
              placeholder="450"
            />
          </label>
          <label>
            Sauce
            <input
              value={form.sauce}
              onChange={setField('sauce')}
              placeholder="chili garlic"
            />
          </label>
          <label className="span-2">
            Notes
            <textarea
              rows={3}
              value={form.notes}
              onChange={setField('notes')}
              placeholder="Late-night order, extra crispy…"
            />
          </label>
          <label className="span-2">
            Fries photo {isEdit ? '(optional)' : ''}
            <input
              type="file"
              accept="image/jpeg,image/png,image/gif,image/webp"
              onChange={onFile}
              required={!isEdit}
            />
          </label>

          {preview ? (
            <div className="form-preview span-2">
              <img
                src={
                  preview.startsWith('blob:') || preview.startsWith('http')
                    ? preview
                    : mediaUrl(preview)
                }
                alt="Preview"
              />
            </div>
          ) : null}

          {error ? <p className="status status--error span-2">{error}</p> : null}

          <div className="span-2">
            <button type="submit" className="btn btn--primary" disabled={busy}>
              {busy ? 'Saving…' : isEdit ? 'Save changes' : 'Publish to timeline'}
            </button>
          </div>
        </form>
      </section>
    </Layout>
  )
}
