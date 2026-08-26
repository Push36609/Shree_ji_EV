import React, { useMemo, useState } from 'react';
import { ArrowLeft, ImagePlus, LayoutGrid, Lock, MessageSquare, Moon, Plus, Sun, Trash2, ClipboardList } from 'lucide-react';
import { fileToDataUrl } from '../utils/adminData';

const emptyScooter = {
  name: '',
  price: '',
  range_km: '',
  top_speed: '',
  charging_time: '',
  description: '',
  label: '',
  battery: '',
  color: '',
  model_year: '',
  variant: '',
  motor_power: '',
  warranty: '',
  brakes: '',
  tyres: '',
  long_description: '',
  features: '',
  image_url: '',
  images: [],
};

const AdminPanel = ({
  onClose,
  scooters,
  galleryImages,
  reviews,
  bookings,
  theme,
  setTheme,
  onAuthenticated,
  onAddScooter,
  onDeleteScooter,
  onAddGalleryImages,
  onDeleteGalleryImage,
  onDeleteReview,
  onUpdateBookingStatus,
}) => {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [activeTab, setActiveTab] = useState('scooters');
  const [scooterForm, setScooterForm] = useState(emptyScooter);
  const [previews, setPreviews] = useState([]);
  const [imageError, setImageError] = useState('');
  const [galleryMeta, setGalleryMeta] = useState({ title: '', category: '' });
  const isDark = theme === 'dark';

  const tabs = useMemo(() => [
    { id: 'scooters', label: 'Scooters', icon: LayoutGrid },
    { id: 'gallery', label: 'Gallery', icon: ImagePlus },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare },
    { id: 'bookings', label: 'Bookings', icon: ClipboardList },
  ], []);

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    try {
      await onAuthenticated?.(password);
      setAuthenticated(true);
      setPasswordError('');
    } catch (error) {
      setPasswordError(error.message || 'Wrong password. Please try again.');
    }
  };

  const handleScooterImages = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    const availableSlots = Math.max(0, 5 - previews.length);

    if (availableSlots === 0) {
      setImageError('Image limit exceeded. You can upload only 5 scooter images.');
      event.target.value = '';
      return;
    }

    const selectedFiles = files.slice(0, availableSlots);
    const images = await Promise.all(selectedFiles.map(fileToDataUrl));
    const nextImages = [...previews, ...images];

    if (files.length > availableSlots) {
      setImageError('Image limit exceeded. Only 5 scooter images are allowed.');
    } else {
      setImageError('');
    }

    setPreviews(nextImages);
    setScooterForm(prev => ({ ...prev, images: nextImages, image_url: nextImages[0] || '' }));
    event.target.value = '';
  };

  const removeScooterImage = (imageToRemove) => {
    const nextImages = previews.filter(image => image !== imageToRemove);
    setPreviews(nextImages);
    setImageError('');
    setScooterForm(prev => ({ ...prev, images: nextImages, image_url: nextImages[0] || '' }));
  };

  const handleScooterSubmit = (event) => {
    event.preventDefault();
    onAddScooter({
      ...scooterForm,
      price: Number(scooterForm.price),
      range_km: Number(scooterForm.range_km),
      top_speed: Number(scooterForm.top_speed),
      charging_time: scooterForm.charging_time,
      details: {
        label: scooterForm.label || 'Electric scooter',
        battery: scooterForm.battery || 'Lithium-ion',
        color: scooterForm.color,
        model_year: scooterForm.model_year,
        variant: scooterForm.variant,
        motor_power: scooterForm.motor_power,
        warranty: scooterForm.warranty,
        brakes: scooterForm.brakes,
        tyres: scooterForm.tyres,
        long_description: scooterForm.long_description,
        features: scooterForm.features.split(',').map(item => item.trim()).filter(Boolean),
      },
    }, password);
    setScooterForm(emptyScooter);
    setPreviews([]);
    setImageError('');
  };

  const handleGalleryFiles = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    const images = await Promise.all(files.map(async (file, index) => ({
      url: await fileToDataUrl(file),
      title: galleryMeta.title || file.name.replace(/\.[^.]+$/, '') || `Scooter image ${index + 1}`,
      category: galleryMeta.category || 'Scooter',
    })));
    await onAddGalleryImages(images, password);
    setGalleryMeta({ title: '', category: '' });
    event.target.value = '';
  };

  const closePanel = () => {
    setPassword('');
    setPasswordError('');
    setAuthenticated(false);
    onClose();
  };

  return (
    <main className="relative z-10 min-h-screen px-4 py-5 text-text dark:text-dark-text sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-40px)] w-full max-w-7xl flex-col overflow-hidden rounded-3xl text-text dark:text-dark-text">
        <div className="glass-panel mb-5 flex flex-col gap-4 rounded-3xl border-b border-white/40 px-5 py-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <p className="text-base font-extrabold uppercase tracking-[0.2em] text-brand-indigo dark:text-cyan-300 sm:text-lg">AMBUJ command center</p>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Admin Controls</h2>
            <p className="mt-1 text-sm font-medium text-muted dark:text-dark-muted">This glass cockpit is tuned for Ambuj only. Quiet power, full control.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="glass-button inline-flex h-11 w-11 items-center justify-center rounded-xl text-text dark:text-dark-text"
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button type="button" onClick={closePanel} className="glass-button inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-text dark:text-dark-text">
              <ArrowLeft size={18} /> Website
            </button>
          </div>
        </div>

        {!authenticated ? (
          <form onSubmit={handlePasswordSubmit} className="glass-panel mx-auto flex min-h-[520px] w-full max-w-md flex-col justify-center rounded-3xl px-5 py-10 sm:px-8">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-indigo/15 text-brand-indigo dark:bg-cyan-400/10 dark:text-cyan-300">
              <Lock size={24} />
            </div>
            <h3 className="font-display text-3xl font-bold">Welcome, Ambuj</h3>
            <p className="mt-2 text-sm leading-6 text-muted dark:text-dark-muted">This private control room opens for Ambuj only. Enter the password and take charge of scooters, gallery, bookings, and reviews.</p>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="input-base mt-7 rounded-xl px-4 py-3.5 text-base"
              placeholder="Password"
              autoFocus
            />
            {passwordError && <p className="mt-3 text-sm font-semibold text-rose-500">{passwordError}</p>}
            <button type="submit" className="btn-shine mt-5 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-violet px-6 py-3.5 font-bold text-white shadow-indigo-glow">
              Unlock admin
            </button>
          </form>
        ) : (
          <div className="grid flex-1 grid-cols-1 gap-5 overflow-hidden md:grid-cols-[240px_1fr]">
            <aside className="glass-panel flex gap-2 overflow-x-auto rounded-3xl p-3 md:flex-col md:p-4">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${activeTab === tab.id ? 'bg-brand-indigo text-white shadow-indigo-glow dark:bg-cyan-500' : 'glass-button text-muted dark:text-dark-muted'}`}
                  >
                    <Icon size={17} />
                    {tab.label}
                  </button>
                );
              })}
            </aside>

            <div className="glass-panel overflow-y-auto rounded-3xl p-5 sm:p-7">
              {activeTab === 'scooters' && (
                <div className="grid gap-6 lg:grid-cols-[1fr_.9fr]">
                  <form onSubmit={handleScooterSubmit} className="light-card rounded-3xl p-5 sm:p-6">
                    <h3 className="mb-5 font-display text-2xl font-bold">Add Scooter Detail</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        ['name', 'Scooter name', 'text'],
                        ['price', 'Price', 'number'],
                        ['range_km', 'Range km', 'number'],
                        ['top_speed', 'Top speed', 'text'],
                        ['charging_time', 'Charging time', 'text'],
                        ['battery', 'Battery', 'text'],
                        ['color', 'Color', 'text'],
                        ['model_year', 'Model year', 'text'],
                        ['variant', 'Variant', 'text'],
                        ['motor_power', 'Motor power', 'text'],
                        ['warranty', 'Warranty', 'text'],
                        ['brakes', 'Brakes', 'text'],
                        ['tyres', 'Tyres', 'text'],
                        ['label', 'Card label', 'text'],
                        ['features', 'Features comma separated', 'text'],
                      ].map(([name, label, type]) => (
                        <label key={name} className="text-sm font-semibold">
                          {label}
                          <input required={['name', 'price', 'range_km', 'top_speed', 'charging_time'].includes(name)} type={type} value={scooterForm[name]} onChange={(event) => setScooterForm(prev => ({ ...prev, [name]: event.target.value }))} className="input-base mt-2 w-full rounded-xl px-4 py-3" />
                        </label>
                      ))}
                      <label className="text-sm font-semibold sm:col-span-2">
                        Description
                        <textarea required value={scooterForm.description} onChange={(event) => setScooterForm(prev => ({ ...prev, description: event.target.value }))} rows={3} className="input-base mt-2 w-full resize-none rounded-xl px-4 py-3" />
                      </label>
                      <label className="text-sm font-semibold sm:col-span-2">
                        Full detail information
                        <textarea value={scooterForm.long_description} onChange={(event) => setScooterForm(prev => ({ ...prev, long_description: event.target.value }))} rows={4} className="input-base mt-2 w-full resize-none rounded-xl px-4 py-3" placeholder="Write bigger product information for the detail page" />
                      </label>
                      <label className="text-sm font-semibold sm:col-span-2">
                        Scooter images, up to 5
                        <input required={!scooterForm.image_url} type="file" accept="image/*" multiple onChange={handleScooterImages} className="input-base mt-2 w-full rounded-xl px-4 py-3" />
                        <span className="mt-2 block text-xs font-medium text-muted dark:text-dark-muted">{previews.length}/5 images selected</span>
                        {imageError && <span className="mt-2 block text-xs font-bold text-rose-500">{imageError}</span>}
                      </label>
                    </div>
                    {previews.length > 0 && (
                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
                        {previews.map((image, index) => (
                          <div key={image} className="relative rounded-2xl bg-white/50 p-2 dark:bg-white/5">
                            <img src={image} alt={`Scooter preview ${index + 1}`} className="h-24 w-full rounded-2xl object-contain" />
                            <button
                              type="button"
                              onClick={() => removeScooterImage(image)}
                              className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg"
                              aria-label={`Remove scooter image ${index + 1}`}
                            >
                              x
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    <button type="submit" className="btn-shine mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-violet px-6 py-3 font-bold text-white">
                      <Plus size={17} /> Add scooter
                    </button>
                  </form>

                  <div className="space-y-3">
                    {scooters.map(scooter => (
                      <div key={scooter.id} className="light-card flex items-center gap-3 rounded-2xl p-3">
                        <img src={scooter.image_url} alt={scooter.name} className="h-16 w-20 rounded-xl object-contain" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold">{scooter.name}</p>
                          <p className="text-xs text-muted dark:text-dark-muted">Rs. {Number(scooter.price || 0).toLocaleString('en-IN')} | {scooter.range_km} km</p>
                        </div>
                        <button type="button" onClick={() => onDeleteScooter(scooter.id, password)} className="rounded-xl bg-rose-500/10 p-3 text-rose-500">
                          <Trash2 size={17} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'gallery' && (
                <div>
                  <div className="light-card mb-6 rounded-3xl p-5 sm:p-6">
                    <h3 className="mb-5 font-display text-2xl font-bold">Upload Gallery Images</h3>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <input value={galleryMeta.title} onChange={(event) => setGalleryMeta(prev => ({ ...prev, title: event.target.value }))} className="input-base rounded-xl px-4 py-3" placeholder="Title optional" />
                      <input value={galleryMeta.category} onChange={(event) => setGalleryMeta(prev => ({ ...prev, category: event.target.value }))} className="input-base rounded-xl px-4 py-3" placeholder="Category optional" />
                      <input type="file" accept="image/*" multiple onChange={handleGalleryFiles} className="input-base rounded-xl px-4 py-3" />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {galleryImages.map(image => (
                      <div key={image.id || image.url} className="light-card relative overflow-hidden rounded-2xl">
                        <img src={image.url} alt={image.title} className="h-48 w-full object-cover" />
                        <div className="p-4">
                          <p className="font-bold">{image.title}</p>
                          <p className="text-xs uppercase tracking-wider text-muted dark:text-dark-muted">{image.category}</p>
                        </div>
                        {image.id && <button type="button" onClick={() => onDeleteGalleryImage(image.id, password)} className="absolute right-3 top-3 rounded-xl bg-rose-500 p-2 text-white"><Trash2 size={16} /></button>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="grid gap-4 md:grid-cols-2">
                  {reviews.length === 0 && <p className="text-muted dark:text-dark-muted">No reviews found.</p>}
                  {reviews.map(review => (
                    <div key={review.id} className="light-card rounded-2xl p-5">
                      <div className="mb-3 flex items-start justify-between gap-4">
                        <div>
                          <p className="font-bold">{review.customer_name}</p>
                          <p className="text-sm text-amber-500">{'★'.repeat(Number(review.rating || 0))}</p>
                        </div>
                        <button type="button" onClick={() => onDeleteReview(review.id, password)} className="rounded-xl bg-rose-500/10 p-3 text-rose-500">
                          <Trash2 size={17} />
                        </button>
                      </div>
                      <p className="text-sm leading-6 text-muted dark:text-dark-muted">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  {bookings.length === 0 && <p className="text-muted dark:text-dark-muted">No test ride bookings yet.</p>}
                  {bookings.map(booking => (
                    <div key={booking.id} className="light-card rounded-2xl p-5">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="font-display text-xl font-bold">{booking.name}</p>
                          <p className="text-sm text-muted dark:text-dark-muted">{booking.phone} | {booking.scooter_name || booking.scooter_id}</p>
                          <p className="mt-1 text-sm text-muted dark:text-dark-muted">{booking.date} at {booking.time}</p>
                        </div>
                        <select value={booking.status || 'Pending'} onChange={(event) => onUpdateBookingStatus(booking.id, event.target.value, password)} className="input-base rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-900 dark:bg-dark-surface dark:text-dark-text">
                          <option value="Pending" className="bg-white text-slate-900 dark:bg-dark-surface dark:text-dark-text">Pending</option>
                          <option value="Confirmed" className="bg-white text-slate-900 dark:bg-dark-surface dark:text-dark-text">Confirmed</option>
                          <option value="Completed" className="bg-white text-slate-900 dark:bg-dark-surface dark:text-dark-text">Completed</option>
                          <option value="Cancelled" className="bg-white text-slate-900 dark:bg-dark-surface dark:text-dark-text">Cancelled</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default AdminPanel;
