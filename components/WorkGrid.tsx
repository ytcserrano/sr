
import React from 'react';
// Import Link from react-router-dom for navigation
import { Link } from 'react-router-dom';
import { Project } from '../types';

const PROJECTS: Project[] = [
  { id: '1', title: 'Orizon Skin', category: 'Visual Identity', imageUrl: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800', year: '2024' },
  { id: '2', title: 'Aurelia Home', category: 'E-commerce', imageUrl: 'https://images.unsplash.com/photo-1616489953149-75577aaf9d55?auto=format&fit=crop&q=80&w=800', year: '2023' },
  { id: '3', title: 'Nara Coffee', category: 'Packaging', imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800', year: '2024' },
  { id: '4', title: 'Lumina Studio', category: 'Web Experience', imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800', year: '2024' },
];

const WorkGrid: React.FC = () => {
  return (
    <section className="py-24 px-6 max-w-[1600px] mx-auto">
      <div className="flex justify-between items-end mb-16">
        <h2 className="text-4xl md:text-5xl uppercase tracking-tighter">Selected Works</h2>
        <Link to="/" className="text-sm uppercase tracking-widest font-bold border-b border-[#143335] pb-1 hover:opacity-50 transition-opacity">Explore All</Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {PROJECTS.map((project) => (
          <div key={project.id} className="group cursor-pointer">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#143335]/10 group-hover:bg-[#143335]/0 transition-colors duration-500" />
            </div>
            <div className="mt-6 flex justify-between items-start">
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-1">{project.category}</p>
                <h3 className="text-xl serif italic group-hover:underline decoration-1 underline-offset-4">{project.title}</h3>
              </div>
              <span className="text-[10px] font-bold opacity-30 mt-1">/{project.year}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkGrid;
