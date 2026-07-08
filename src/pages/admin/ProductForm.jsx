import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';
import { Upload } from '../../components/Icons.jsx';

const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4MB

const SPEC_FIELDS = [
  ['outer', 'Outer dimensions'],
  ['innerWall', 'Inner wall'],
  ['innerFR', 'Fire-resistant inner'],
  ['doorPassage', 'Door passage'],
  ['weight', 'Weight'],
  ['volume', 'Volume'],
  ['lock', 'Lock type'],
  ['accessories', 'Accessories supplied'],
  ['warranty', 'Warranty'],
];

const emptyForm = {
  code: '',
  name: '',
  type: '',
  capacity: '',
  price: '',
  feature: '',
  image_url: '',
  image_urls: [],
  image_note: '',
  is_custom: false,
  blurb: '',
  wa_text: '',
  display_order: 0,
  is_published: true,
  specs: {},
};

const inputCls =
  'mt-1.5 w-full rounded-xl border border-brand-line bg-white px-4 py-2.5 text-[14px] text-brand-ink placeholder:text-brand-ink/40 focus:outline-none focus:ring-2 focus:ring-brand-navy/30 focus:border-brand-navy transition';

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-[13px] font-medium text-brand-ink/75">{label}</span>
      {children}
    </label>
  );
}

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      const { data, error: err } = await supabase.from('products').select('*').eq('id', id).single();
      if (err) {
        setError(err.message);
      } else if (data) {
        setForm({ ...emptyForm, ...data, specs: data.specs ?? {} });
        const urls = data.image_urls && Array.isArray(data.image_urls) && data.image_urls.length > 0
          ? data.image_urls
          : (data.image_url ? [data.image_url] : []);
        setImages(urls.map((url, index) => ({
          id: `existing-${index}-${Date.now()}`,
          file: null,
          url,
          isNew: false
        })));
      }
      setLoading(false);
    })();
  }, [id, isEdit]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const setSpec = (key, value) => setForm((f) => ({ ...f, specs: { ...f.specs, [key]: value } }));

  const onFilesChange = (e) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const newImages = [];
    let fileError = null;

    for (const f of files) {
      if (f.size > MAX_FILE_BYTES) {
        fileError = 'One or more images are too large — please use files under 4MB.';
        continue;
      }
      newImages.push({
        id: `new-${Date.now()}-${Math.random()}`,
        file: f,
        url: URL.createObjectURL(f),
        isNew: true
      });
    }

    if (fileError) {
      setError(fileError);
    } else {
      setError(null);
    }

    if (newImages.length > 0) {
      setImages((prev) => [...prev, ...newImages]);
    }
    e.target.value = '';
  };

  const deleteImage = (idToRemove) => {
    setImages((prev) => {
      const img = prev.find((item) => item.id === idToRemove);
      if (img && img.isNew && img.url) {
        URL.revokeObjectURL(img.url);
      }
      return prev.filter((item) => item.id !== idToRemove);
    });
  };

  const moveImage = (index, direction) => {
    setImages((prev) => {
      const nextImages = [...prev];
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= nextImages.length) return prev;
      const temp = nextImages[index];
      nextImages[index] = nextImages[targetIndex];
      nextImages[targetIndex] = temp;
      return nextImages;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const finalUrls = [];

      for (const img of images) {
        if (img.isNew && img.file) {
          const ext = img.file.name.split('.').pop();
          const path = `${form.code.trim() || 'product'}-${Date.now()}-${Math.random()}.${ext}`;
          const { error: uploadErr } = await supabase.storage
            .from('product-images')
            .upload(path, img.file, { upsert: true });
          if (uploadErr) throw uploadErr;
          const { data: pub } = supabase.storage.from('product-images').getPublicUrl(path);
          finalUrls.push(pub.publicUrl);
        } else {
          finalUrls.push(img.url);
        }
      }

      const payload = {
        code: form.code.trim(),
        name: form.name.trim(),
        type: form.type,
        capacity: form.capacity,
        price: Number(form.price) || 0,
        feature: form.feature,
        image_url: finalUrls[0] || '',
        image_urls: finalUrls,
        image_note: form.image_note || null,
        specs: form.specs,
        is_custom: form.is_custom,
        blurb: form.blurb,
        wa_text: form.wa_text,
        display_order: Number(form.display_order) || 0,
        is_published: form.is_published,
      };

      const { error: saveErr } = isEdit
        ? await supabase.from('products').update(payload).eq('id', id)
        : await supabase.from('products').insert(payload);

      if (saveErr) throw saveErr;
      navigate('/admin/products');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-brand-ink/50 text-sm">Loading…</p>;

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl">
      <div className="card-min p-6 grid gap-4 sm:grid-cols-2">
        <Field label="Code (unique, e.g. RG11)">
          <input required value={form.code} onChange={(e) => set('code', e.target.value)} className={inputCls} />
        </Field>
        <Field label="Name">
          <input required value={form.name} onChange={(e) => set('name', e.target.value)} className={inputCls} />
        </Field>
        <Field label="Type">
          <input value={form.type ?? ''} onChange={(e) => set('type', e.target.value)} className={inputCls} placeholder="Electronic, Mechanical Lock…" />
        </Field>
        <Field label="Capacity">
          <input value={form.capacity ?? ''} onChange={(e) => set('capacity', e.target.value)} className={inputCls} placeholder="32 L" />
        </Field>
        <Field label="Price (₹)">
          <input type="number" min="0" step="1" value={form.price} onChange={(e) => set('price', e.target.value)} className={inputCls} />
        </Field>
        <Field label="Display order">
          <input type="number" value={form.display_order} onChange={(e) => set('display_order', e.target.value)} className={inputCls} />
        </Field>

        <div className="sm:col-span-2">
          <Field label="Short feature / description">
            <textarea rows={2} value={form.feature ?? ''} onChange={(e) => set('feature', e.target.value)} className={inputCls} />
          </Field>
        </div>

        <div className="sm:col-span-2 flex flex-wrap items-center gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.is_published} onChange={(e) => set('is_published', e.target.checked)} className="rounded text-brand-navy focus:ring-brand-navy/30" />
            Published (visible on site)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.is_custom} onChange={(e) => set('is_custom', e.target.checked)} className="rounded text-brand-navy focus:ring-brand-navy/30" />
            Custom / bespoke model
          </label>
        </div>

        {form.is_custom && (
          <>
            <Field label="Blurb (custom model card text)">
              <input value={form.blurb ?? ''} onChange={(e) => set('blurb', e.target.value)} className={inputCls} />
            </Field>
            <Field label="WhatsApp enquiry text">
              <input value={form.wa_text ?? ''} onChange={(e) => set('wa_text', e.target.value)} className={inputCls} />
            </Field>
          </>
        )}
      </div>

      <div className="card-min p-6 mt-5">
        <div>
          <h3 className="font-display font-semibold text-brand-navy text-base">Photos</h3>
          <p className="text-[12px] text-brand-ink/50 mt-0.5">
            Add one or more photos. The first image will be used as the primary display photo.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-4">
          {images.map((img, index) => (
            <div
              key={img.id}
              className="relative w-32 h-36 rounded-xl bg-white border border-brand-line overflow-hidden flex flex-col justify-between"
            >
              {/* Image preview */}
              <div className="flex-1 min-h-0 bg-brand-mist flex items-center justify-center p-2 relative group">
                <img
                  src={img.url}
                  alt=""
                  className="w-full h-full object-contain"
                />
                {index === 0 && (
                  <span className="absolute top-1 left-1 text-[9px] font-bold bg-brand-orange text-white px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                    Primary
                  </span>
                )}
              </div>

              {/* Action bar */}
              <div className="h-8 flex items-center justify-between border-t border-brand-line px-1.5 bg-brand-mist/50">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveImage(index, -1)}
                    disabled={index === 0}
                    className="p-1 rounded text-brand-navy/75 hover:bg-brand-navy/10 disabled:opacity-30 disabled:hover:bg-transparent"
                    title="Move left"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => moveImage(index, 1)}
                    disabled={index === images.length - 1}
                    className="p-1 rounded text-brand-navy/75 hover:bg-brand-navy/10 disabled:opacity-30 disabled:hover:bg-transparent"
                    title="Move right"
                  >
                    →
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => deleteImage(img.id)}
                  className="p-1 rounded text-red-600 hover:bg-red-50"
                  title="Remove photo"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}

          {/* Add Photos button */}
          <label className="w-32 h-36 rounded-xl border-2 border-dashed border-brand-line hover:border-brand-navy/35 flex flex-col items-center justify-center cursor-pointer transition-colors text-brand-ink/40 hover:text-brand-navy bg-brand-mist/20 shrink-0">
            <Upload className="w-5 h-5 mb-1.5" />
            <span className="text-[11px] font-semibold tracking-tight">Add Photos</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={onFilesChange}
              className="hidden"
            />
          </label>
        </div>
        <p className="mt-2.5 text-[11px] text-brand-ink/50">JPG or PNG, under 4MB per image.</p>
      </div>

      <div className="card-min p-6 mt-5">
        <h3 className="font-display font-semibold text-brand-navy">Specifications</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {SPEC_FIELDS.map(([key, label]) => (
            <Field key={key} label={label}>
              {key === 'accessories' ? (
                <textarea rows={2} value={form.specs[key] ?? ''} onChange={(e) => setSpec(key, e.target.value)} className={inputCls} />
              ) : (
                <input value={form.specs[key] ?? ''} onChange={(e) => setSpec(key, e.target.value)} className={inputCls} />
              )}
            </Field>
          ))}
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 flex gap-3">
        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? 'Saving…' : isEdit ? 'Save model' : 'Add model'}
        </button>
        <button type="button" onClick={() => navigate('/admin/products')} className="btn-outline">
          Cancel
        </button>
      </div>
    </form>
  );
}
