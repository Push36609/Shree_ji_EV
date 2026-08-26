import React, { useState } from 'react';
import { MessageSquarePlus, Star } from 'lucide-react';

const Reviews = ({ reviews = [], onReviewSaved }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customer_name: '',
    rating: 5,
    comment: ''
  });
  const [formStatus, setFormStatus] = useState({ type: null, message: '' });
  const [submitting, setSubmitting] = useState(false);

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
        onReviewSaved?.();
        setFormStatus({ type: 'success', message: 'Review submitted! Thank you.' });
        setFormData({ customer_name: '', rating: 5, comment: '' });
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
          className={`${i <= rating ? 'fill-amber-500 text-amber-500' : 'text-slate-400 dark:text-slate-600'} ${interactive ? 'cursor-pointer transition-transform duration-150 hover:scale-125' : ''}`}
          onClick={interactive ? () => handleRatingChange(i) : undefined}
        />
      );
    }
    return stars;
  };

  const inputClasses = "w-full bg-white dark:bg-dark-bg border border-slate-200 dark:border-white/10 rounded-xl text-text dark:text-dark-text text-base py-3.5 px-4 outline-none transition-all duration-300 focus:border-brand-indigo focus:bg-brand-indigo/5 dark:focus:bg-brand-indigo/10 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)] font-sans resize-none";

  return (
    <section id="reviews" className="py-14 sm:py-16 relative bg-void dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-3 sm:px-5">
        <div className="flex flex-col md:flex-row justify-between items-end gap-5 mb-8 sm:mb-10 reveal">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text dark:text-dark-text mb-4">CUSTOMER <span className="text-gradient-light">REVIEWS</span></h2>
            <p className="text-muted dark:text-dark-muted text-lg leading-relaxed">Read what our owners say about their Electra scooters and booking experience.</p>
          </div>
          <button className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-xl font-semibold text-text dark:text-dark-text bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-indigo-50 dark:hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer text-sm whitespace-nowrap" onClick={() => setShowForm(!showForm)}>
            <MessageSquarePlus size={18} />
            {showForm ? 'View Reviews' : 'Write a Review'}
          </button>
        </div>

        {showForm ? (
          <div className="light-card-violet max-w-2xl mx-auto bg-surface dark:bg-dark-surface border border-slate-200/50 dark:border-white/5 rounded-3xl p-5 sm:p-7">
            <form onSubmit={handleFormSubmit}>
              <h3 className="font-display text-2xl font-bold text-text dark:text-dark-text mb-8">Share Your Ride Experience</h3>
              
              {formStatus.type && (
                <div className={`p-4 rounded-xl flex items-center gap-3 mb-8 font-medium ${formStatus.type === 'success' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'}`}>
                  <span>{formStatus.message}</span>
                </div>
              )}

              <div className="flex flex-col gap-2 mb-6">
                <label className="text-sm font-semibold text-text dark:text-dark-dim ml-1">Your Name</label>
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
                <label className="text-sm font-semibold text-text dark:text-dark-dim ml-1">Rating</label>
                <div className="flex gap-2">
                  {renderStars(formData.rating, true)}
                </div>
              </div>

              <div className="flex flex-col gap-2 mb-6">
                <label className="text-sm font-semibold text-text dark:text-dark-dim ml-1">Your Review</label>
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Tell us about the performance, charging, handling..."
                  className={inputClasses}
                />
              </div>

              <button type="submit" className="w-full inline-flex justify-center items-center gap-2 px-10 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-brand-indigo to-brand-violet shadow-indigo-glow hover:shadow-violet-glow hover:-translate-y-0.5 transition-all duration-300 btn-shine border-none cursor-pointer text-base tracking-wider disabled:opacity-70 mt-4" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        ) : (
          <div>
            {reviews.length === 0 ? (
              <p className="text-center text-muted dark:text-dark-muted">No reviews yet. Be the first to write one!</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-reveal">
                {reviews.map((review) => (
                  <div key={review.id} className="light-card-cyan bg-surface dark:bg-dark-surface border border-slate-200/50 dark:border-white/5 rounded-2xl p-6 hover:-translate-y-1.5 hover:border-brand-indigo/30 dark:hover:border-indigo-500/30 transition-all duration-400 flex flex-col h-full group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-brand-indigo/20 text-brand-indigo dark:text-indigo-400 font-bold text-lg flex items-center justify-center shrink-0">
                        {review.customer_name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-text dark:text-dark-text text-lg">{review.customer_name}</h4>
                        <div className="flex gap-1 mt-1">{renderStars(review.rating)}</div>
                      </div>
                    </div>
                    <p className="text-muted dark:text-dark-muted leading-relaxed text-sm italic mb-6 flex-1">"{review.comment}"</p>
                    <span className="text-xs text-dim dark:text-dark-muted font-medium">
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

