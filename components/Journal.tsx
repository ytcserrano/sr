
import React from 'react';
import { Article } from '../types';

const ARTICLES: Article[] = [
  { id: '1', title: 'The Importance of White Space in Rituals', date: 'Oct 24, 2024', imageUrl: 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=800' },
  { id: '2', title: 'Color Theory: The Matcha Green Psychology', date: 'Sep 12, 2024', imageUrl: 'https://images.unsplash.com/photo-1544739313-6fad02872377?auto=format&fit=crop&q=80&w=800' },
  { id: '3', title: 'Finding Balance in UI/UX Layouts', date: 'Aug 05, 2024', imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800' },
];

const Journal: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-[#FCFBF6]">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex justify-between items-center mb-16">
          <h2 className="text-4xl uppercase tracking-tighter">The Journal</h2>
          <button className="text-sm uppercase tracking-widest font-bold hover:opacity-50">Read All Articles</button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {ARTICLES.map((article) => (
            <div key={article.id} className="group cursor-pointer">
              <div className="aspect-square overflow-hidden mb-6 rounded-sm">
                <img 
                  src={article.imageUrl} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                />
              </div>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">{article.date}</p>
              <h3 className="text-2xl serif italic group-hover:underline underline-offset-4 decoration-1">{article.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journal;
