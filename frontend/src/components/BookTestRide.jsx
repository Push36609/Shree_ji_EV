import React, { useState, useEffect } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Phone, User } from 'lucide-react';

const BookTestRide = ({ scooters, selectedScooterId, setSelectedScooterId }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    scooter_id: '',
    date: '',
    time: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  useEffect(() => {
    if (selectedScooterId) {
      setFormData(prev => ({ ...prev, scooter_id: selectedScooterId }));
    }
  }, [selectedScooterId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (status.type) {
      setStatus({ type: null, message: '' });
    }
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Name is required';
    if (!formData.phone.trim()) return 'Phone number is required';
    if (!/^\d{10}$/.test(formData.phone.trim())) return 'Phone number must be a 10-digit number';
    if (!formData.scooter_id) return 'Please select a scooter';
    if (!formData.date) return 'Please select a date';
    
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0,0,0,0);
    if (selectedDate < today) return 'Date cannot be in the past';

    if (!formData.time) return 'Please select a preferred slot';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errorMsg = validateForm();
    if (errorMsg) {
      setStatus({ type: 'error', message: errorMsg });
      return;
    }

    setSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/test-ride', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      
      if (result.success) {
        setStatus({
          type: 'success',
          message: `Booking Confirmed! ID: #${result.bookingId}. We will call you shortly.`
        });
        setFormData({
          name: '',
          phone: '',
          scooter_id: '',
          date: '',
          time: ''
        });
        if (setSelectedScooterId) {
          setSelectedScooterId('');
        }
      } else {
        setStatus({ type: 'error', message: result.message || 'Failed to complete booking.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Network error. Please try again later.' });
    } finally {
      setSubmitting(false);
    }
  };

  const getTomorrowDateString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const inputClasses = "w-full input-base rounded-xl text-base py-3.5 px-4 outline-none transition-all duration-300 focus:border-brand-indigo focus:bg-brand-indigo/5 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)] font-sans disabled:opacity-50 disabled:cursor-not-allowed pl-11";
  const selectClasses = "w-full input-base rounded-xl text-base py-3.5 px-4 outline-none transition-all duration-300 focus:border-brand-indigo focus:bg-brand-indigo/5 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)] font-sans appearance-none bg-white dark:bg-dark-surface";

  return (
    <section id="book-ride" className="py-14 sm:py-16 relative bg-deep dark:bg-dark-surface">
      <div className="absolute rounded-full blur-[100px] pointer-events-none z-0" style={{ bottom: '10%', left: '5%', background: 'rgba(34, 211, 238, 0.1)', width: '600px', height: '400px' }}></div>
      
      <div className="max-w-7xl mx-auto px-3 sm:px-5 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 reveal">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text dark:text-dark-text mb-4">BOOK A <span className="text-gradient-light">TEST RIDE</span></h2>
          <p className="text-muted dark:text-dark-muted text-lg leading-relaxed">Schedule your free test ride today. Select your nearest hub, date, and preferred scooter model.</p>
        </div>

        <div className="light-card max-w-5xl mx-auto rounded-3xl p-5 sm:p-7 md:p-8 border border-slate-200 dark:border-white/5 shadow-card-lg dark:shadow-card-dark reveal-scale">
          <form onSubmit={handleSubmit}>
            {status.type && (
              <div className={`p-4 rounded-xl flex items-center gap-3 mb-8 font-medium ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'}`}>
                {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                <span>{status.message}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-semibold text-text dark:text-dark-dim ml-1">Your Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-dim dark:text-dark-muted" size={18} />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    className={inputClasses}
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-sm font-semibold text-text dark:text-dark-dim ml-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-dim dark:text-dark-muted" size={18} />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className={inputClasses}
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label htmlFor="scooter_id" className="text-sm font-semibold text-text dark:text-dark-dim ml-1">Select Scooter Model</label>
                <div className="relative">
                  <select
                    id="scooter_id"
                    name="scooter_id"
                    className={selectClasses}
                    value={formData.scooter_id}
                    onChange={handleChange}
                  >
                    <option value="" className="bg-surface dark:bg-dark-surface text-text dark:text-dark-text">Choose scooter...</option>
                    {scooters.map(scooter => (
                      <option key={scooter.id} value={scooter.id} className="bg-surface dark:bg-dark-surface text-text dark:text-dark-text">
                        {scooter.name} (Starts at ₹{scooter.price.toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="date" className="text-sm font-semibold text-text dark:text-dark-dim ml-1">Date</label>
                <div className="relative">
                  <input
                    type="date"
                    id="date"
                    name="date"
                    min={getTomorrowDateString()}
                    className={selectClasses}
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="time" className="text-sm font-semibold text-text dark:text-dark-dim ml-1">Preferred Time Slot</label>
                <div className="relative">
                  <select
                    id="time"
                    name="time"
                    className={selectClasses}
                    value={formData.time}
                    onChange={handleChange}
                  >
                    <option value="" className="bg-surface dark:bg-dark-surface text-text dark:text-dark-text">Select time slot...</option>
                    <option value="09:00:00" className="bg-surface dark:bg-dark-surface text-text dark:text-dark-text">09:00 AM - 11:00 AM</option>
                    <option value="11:00:00" className="bg-surface dark:bg-dark-surface text-text dark:text-dark-text">11:00 AM - 01:00 PM</option>
                    <option value="13:00:00" className="bg-surface dark:bg-dark-surface text-text dark:text-dark-text">01:00 PM - 03:00 PM</option>
                    <option value="15:00:00" className="bg-surface dark:bg-dark-surface text-text dark:text-dark-text">03:00 PM - 05:00 PM</option>
                    <option value="17:00:00" className="bg-surface dark:bg-dark-surface text-text dark:text-dark-text">05:00 PM - 07:00 PM</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center">
              <button type="submit" className="w-full md:w-auto inline-flex justify-center items-center gap-2 px-10 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-brand-indigo to-brand-violet shadow-indigo-glow hover:shadow-violet-glow hover:-translate-y-0.5 transition-all duration-300 btn-shine border-none cursor-pointer text-base tracking-wider disabled:opacity-70" disabled={submitting}>
                {submitting ? 'Booking...' : 'BOOK NOW'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookTestRide;

