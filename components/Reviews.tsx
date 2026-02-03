import React, { useState } from 'react';
import { Star, MessageSquare } from 'lucide-react';
import { INITIAL_REVIEWS } from '../constants';
import { Review } from '../types';

const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [newReview, setNewReview] = useState({ author: '', rating: 5, text: '' });
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.text.trim() || !newReview.author.trim()) return;

    const review: Review = {
      id: Date.now().toString(),
      author: newReview.author,
      rating: newReview.rating,
      text: newReview.text,
      date: 'Just now'
    };

    setReviews([review, ...reviews]);
    setNewReview({ author: '', rating: 5, text: '' });
    setIsFormOpen(false);
  };

  return (
    <section id="reviews" className="py-20 bg-coffee-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-coffee-900 mb-4">Customer Reviews</h2>
          <div className="h-1 w-20 bg-coffee-600 mx-auto"></div>
          <p className="mt-4 text-coffee-700">See what our Fairbanks community has to say</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-lg shadow-sm border border-coffee-100">
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < review.rating ? 'fill-current' : 'text-gray-300 fill-none'}`} 
                  />
                ))}
              </div>
              <p className="text-stone-600 italic mb-6 leading-relaxed">"{review.text}"</p>
              <div className="flex justify-between items-center text-sm">
                <span className="font-bold text-coffee-900">{review.author}</span>
                <span className="text-stone-400">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
          {!isFormOpen ? (
            <div className="p-8 text-center">
              <h3 className="text-xl font-bold text-coffee-900 mb-2">Have you visited us?</h3>
              <p className="text-stone-600 mb-6">Be the first to review!</p>
              <button 
                onClick={() => setIsFormOpen(true)}
                className="inline-flex items-center gap-2 bg-coffee-600 hover:bg-coffee-700 text-white px-6 py-3 rounded-full font-medium transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Write a Review
              </button>
            </div>
          ) : (
            <div className="p-8">
              <h3 className="text-xl font-bold text-coffee-900 mb-6 text-center">Share Your Experience</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={newReview.author}
                    onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="focus:outline-none"
                      >
                        <Star 
                          className={`w-8 h-8 ${star <= newReview.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Review</label>
                  <textarea
                    required
                    value={newReview.text}
                    onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent outline-none"
                    placeholder="Tell us about your coffee..."
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-coffee-600 hover:bg-coffee-700 text-white py-2 rounded-lg font-medium transition-colors"
                  >
                    Post Review
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-stone-700 py-2 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
