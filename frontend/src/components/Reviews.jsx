import React, { useState, useEffect } from 'react';
import { Star, MessageSquarePlus, MessageSquareCode } from 'lucide-react';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Review Form state
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customer_name: '',
    rating: 5,
    comment: ''
  });
  const [formStatus, setFormStatus] = useState({ type: null, message: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/reviews');
      const result = await response.json();
      if (result.success) {
        setReviews(result.data);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('Failed to fetch reviews.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRatingChange = (rating) => {
    setFormData(prev => ({ ...prev, rating }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.customer_name.trim()) {
      setFormStatus({ type: 'error', message: 'Name is required' });
      return;
    }
    if (!formData.comment.trim()) {
      setFormStatus({ type: 'error', message: 'Review comment is required' });
      return;
    }

    setSubmitting(true);
    setFormStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const result = await response.json();

      if (result.success) {
        setFormStatus({ type: 'success', message: 'Review submitted! Thank you.' });
        setFormData({ customer_name: '', rating: 5, comment: '' });
        // Refresh reviews
        fetchReviews();
        // Hide form after a small delay
        setTimeout(() => {
          setShowForm(false);
          setFormStatus({ type: null, message: '' });
        }, 2000);
      } else {
        setFormStatus({ type: 'error', message: result.message || 'Failed to submit review.' });
      }
    } catch (err) {
      setFormStatus({ type: 'error', message: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating, interactive = false) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={interactive ? 24 : 16}
          className={`${
            i <= rating ? 'fill-amber-500 text-amber-500' : 'text-slate-600'
          } ${interactive ? 'cursor-pointer transition-transform duration-150 hover:scale-125' : ''}`}
          onClick={interactive ? () => handleRatingChange(i) : undefined}
        />
      );
    }
    return stars;
  };

  const inputClasses = "w-full bg-[#010206] border border-white/10 rounded-xl text-slate-50 text-base py-3.5 px-4 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-indigo-500/5 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)] font-['Inter',sans-serif] resize-none";

  return (
    <section id="reviews" className="py-24 relative bg-[#010206]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 reveal">
          <div className="max-w-2xl">
            <h2 className="font-['Syne',sans-serif] text-4xl lg:text-5xl font-extrabold text-white mb-4">CUSTOMER <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">REVIEWS</span></h2>
            <p className="text-slate-400 text-lg leading-relaxed">Read what our owners say about their Electra scooters and booking experience.</p>
          </div>
          <button className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer text-sm whitespace-nowrap" onClick={() => setShowForm(!showForm)}>
            <MessageSquarePlus size={18} />
            {showForm ? 'View Reviews' : 'Write a Review'}
          </button>
        </div>

        {showForm ? (
          <div className="light-card-violet max-w-2xl mx-auto bg-[#080D1C] border border-white/5 rounded-3xl p-8">
            <form onSubmit={handleFormSubmit}>
              <h3 className="font-['Syne',sans-serif] text-2xl font-bold text-white mb-8">Share Your Ride Experience</h3>
              
              {formStatus.type && (
                <div className={`p-4 rounded-xl flex items-center gap-3 mb-8 font-medium ${formStatus.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                  <span>{formStatus.message}</span>
                </div>
              )}

              <div className="flex flex-col gap-2 mb-6">
                <label className="text-sm font-semibold text-slate-300 ml-1">Your Name</label>
                <input
                  type="text"
                  name="customer_name"
                  value={formData.customer_name}
                  onChange={handleInputChange}
                  placeholder="e.g. John Doe"
                  className={inputClasses}
                />
              </div>

              <div className="flex flex-col gap-2 mb-6">
                <label className="text-sm font-semibold text-slate-300 ml-1">Rating</label>
                <div className="flex gap-2">
                  {renderStars(formData.rating, true)}
                </div>
              </div>

              <div className="flex flex-col gap-2 mb-6">
                <label className="text-sm font-semibold text-slate-300 ml-1">Your Review</label>
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Tell us about the performance, charging, handling..."
                  className={inputClasses}
                />
              </div>

              <button type="submit" className="w-full inline-flex justify-center items-center gap-2 px-10 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-500 shadow-[0_4px_24px_rgba(99,102,241,0.35)] hover:shadow-[0_8px_32px_rgba(139,92,246,0.45)] hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden before:absolute before:inset-0 before:bg-[linear-gradient(105deg,transparent_40%,rgba(255,255,255,0.18)_50%,transparent_60%)] before:-translate-x-full before:transition-transform before:duration-500 hover:before:translate-x-full border-none cursor-pointer text-base tracking-wider disabled:opacity-70 mt-4" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        ) : (
          <div>
            {loading ? (
              <div className="text-center"><div className="loader"></div></div>
            ) : error ? (
              <p className="text-rose-500 font-medium text-center">{error}</p>
            ) : reviews.length === 0 ? (
              <p className="text-center text-slate-400">No reviews yet. Be the first to write one!</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-reveal">
                {reviews.map((review) => (
                  <div key={review.id} className="light-card-cyan bg-[#080D1C] border border-white/5 rounded-2xl p-6 hover:-translate-y-1.5 hover:border-indigo-500/30 transition-all duration-400 flex flex-col h-full group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-indigo-500/20 text-indigo-400 font-bold text-lg flex items-center justify-center shrink-0">
                        {review.customer_name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-['Syne',sans-serif] font-bold text-white text-lg">{review.customer_name}</h4>
                        <div className="flex gap-1 mt-1">{renderStars(review.rating)}</div>
                      </div>
                    </div>
                    <p className="text-slate-400 leading-relaxed text-sm italic mb-6 flex-1">"{review.comment}"</p>
                    <span className="text-xs text-slate-500 font-medium">
                      {new Date(review.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Reviews;
