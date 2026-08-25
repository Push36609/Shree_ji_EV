import React, { useState, useEffect } from 'react';
import { Calendar, Phone, User, CheckCircle2, AlertCircle } from 'lucide-react';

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

  // Update selected scooter if changed from parent card click
  useEffect(() => {
    if (selectedScooterId) {
      setFormData(prev => ({ ...prev, scooter_id: selectedScooterId }));
    }
  }, [selectedScooterId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Reset status when user starts editing again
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
    
    // Check if date is in the past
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
        // Clear form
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

  // Get tomorrow's date string for min date selection
  const getTomorrowDateString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const inputClasses = "w-full bg-white/5 border border-white/10 rounded-xl text-slate-50 text-base py-3.5 px-4 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-indigo-500/5 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)] font-['Inter',sans-serif] disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <section id="book-ride" className="py-24 relative bg-[#05080F]">
      <div className="absolute rounded-full blur-[100px] pointer-events-none z-0" style={{ bottom: '10%', left: '5%', background: 'rgba(0, 242, 254, 0.1)', width: '600px', height: '400px' }}></div>
      
      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <h2 className="font-['Syne',sans-serif] text-4xl lg:text-5xl font-extrabold text-white mb-6">BOOK A <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">TEST RIDE</span></h2>
          <p className="text-slate-400 text-lg leading-relaxed">Schedule your free test ride today. Select your nearest hub, date, and preferred scooter model.</p>
        </div>

        <div className="light-card max-w-4xl mx-auto bg-[#0D1425] rounded-[32px] p-8 md:p-12 border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] reveal-scale">
          <form onSubmit={handleSubmit}>
            {status.type && (
              <div className={`p-4 rounded-xl flex items-center gap-3 mb-8 font-medium ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                <span>{status.message}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-semibold text-slate-300 ml-1">Your Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    className={`${inputClasses} pl-11`}
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-sm font-semibold text-slate-300 ml-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className={`${inputClasses} pl-11`}
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Select Scooter */}
              <div className="flex flex-col gap-2 md:col-span-2">
                <label htmlFor="scooter_id" className="text-sm font-semibold text-slate-300 ml-1">Select Scooter Model</label>
                <div className="relative">
                  <select
                    id="scooter_id"
                    name="scooter_id"
                    className={`${inputClasses} appearance-none`}
                    value={formData.scooter_id}
                    onChange={handleChange}
                  >
                    <option value="" className="bg-[#05080F] text-slate-50">Choose scooter...</option>
                    {scooters.map(scooter => (
                      <option key={scooter.id} value={scooter.id} className="bg-[#05080F] text-slate-50">
                        {scooter.name} (Starts at ₹{scooter.price.toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date */}
              <div className="flex flex-col gap-2">
                <label htmlFor="date" className="text-sm font-semibold text-slate-300 ml-1">Date</label>
                <div className="relative">
                  <input
                    type="date"
                    id="date"
                    name="date"
                    min={getTomorrowDateString()}
                    className={inputClasses}
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Time */}
              <div className="flex flex-col gap-2">
                <label htmlFor="time" className="text-sm font-semibold text-slate-300 ml-1">Preferred Time Slot</label>
                <div className="relative">
                  <select
                    id="time"
                    name="time"
                    className={`${inputClasses} appearance-none`}
                    value={formData.time}
                    onChange={handleChange}
                  >
                    <option value="" className="bg-[#05080F] text-slate-50">Select time slot...</option>
                    <option value="09:00:00" className="bg-[#05080F] text-slate-50">09:00 AM - 11:00 AM</option>
                    <option value="11:00:00" className="bg-[#05080F] text-slate-50">11:00 AM - 01:00 PM</option>
                    <option value="13:00:00" className="bg-[#05080F] text-slate-50">01:00 PM - 03:00 PM</option>
                    <option value="15:00:00" className="bg-[#05080F] text-slate-50">03:00 PM - 05:00 PM</option>
                    <option value="17:00:00" className="bg-[#05080F] text-slate-50">05:00 PM - 07:00 PM</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center">
              <button type="submit" className="w-full md:w-auto inline-flex justify-center items-center gap-2 px-10 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-500 shadow-[0_4px_24px_rgba(99,102,241,0.35)] hover:shadow-[0_8px_32px_rgba(139,92,246,0.45)] hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden before:absolute before:inset-0 before:bg-[linear-gradient(105deg,transparent_40%,rgba(255,255,255,0.18)_50%,transparent_60%)] before:-translate-x-full before:transition-transform before:duration-500 hover:before:translate-x-full border-none cursor-pointer text-base tracking-wider disabled:opacity-70" disabled={submitting}>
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
