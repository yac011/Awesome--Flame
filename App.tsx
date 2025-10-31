
import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ResourceCard from './components/ResourceCard';
import { resources as allResourcesData } from './data/resources';
import { Resource, Category } from './types';

const App: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [filteredResources, setFilteredResources] = useState<Resource[]>(allResourcesData);

    const categories = useMemo<Category[]>(() => {
        const mainCategories: Category[] = [{ name: 'All' }];
        const categoryMap = new Map<string, Set<string>>();

        allResourcesData.forEach(r => {
            if (!categoryMap.has(r.category)) {
                categoryMap.set(r.category, new Set());
            }
            if (r.subCategory) {
                categoryMap.get(r.category)?.add(r.subCategory);
            }
        });

        categoryMap.forEach((subCategories, categoryName) => {
            mainCategories.push({
                name: categoryName,
                subCategories: subCategories.size > 0 ? Array.from(subCategories).sort() : undefined,
            });
        });

        return mainCategories;
    }, []);

    useEffect(() => {
        const lowercasedTerm = searchTerm.toLowerCase();

        const results = allResourcesData.filter(resource => {
            const matchesCategory = selectedCategory === 'All' || 
                                    resource.category === selectedCategory.split(' - ')[0] && 
                                    (selectedCategory.split(' - ').length === 1 || resource.subCategory === selectedCategory.split(' - ')[1]);

            if (!matchesCategory) return false;

            const matchesSearch = 
                resource.title.toLowerCase().includes(lowercasedTerm) ||
                (resource.author && resource.author.toLowerCase().includes(lowercasedTerm)) ||
                resource.description.toLowerCase().includes(lowercasedTerm);

            return matchesSearch;
        });

        setFilteredResources(results);
    }, [searchTerm, selectedCategory]);
    
    return (
        <div className="min-h-screen bg-slate-900 text-white font-sans">
            <div className="bg-gradient-to-b from-slate-900 to-slate-900/50 backdrop-blur-lg">
               <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
            </div>
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="md:grid md:grid-cols-12 md:gap-8">
                    <div className="md:col-span-3 lg:col-span-2">
                        <Sidebar 
                            categories={categories}
                            selectedCategory={selectedCategory}
                            onSelectCategory={setSelectedCategory}
                        />
                    </div>

                    <main className="md:col-span-9 lg:col-span-10 py-6">
                        {filteredResources.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredResources.map(resource => (
                                    <ResourceCard key={resource.id} resource={resource} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <h3 className="text-2xl font-bold text-slate-400">No Results Found</h3>
                                <p className="text-slate-500 mt-2">Try adjusting your search or filters.</p>
                            </div>
                        )}
                    </main>
                </div>
            </div>
             <footer className="text-center py-8 text-slate-500 text-sm">
                <p>Built with React, TypeScript, and Tailwind CSS.</p>
                <p>Inspired by the <a href="https://github.com/flame-engine/awesome-flame" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:underline">awesome-flame</a> repository.</p>
            </footer>
        </div>
    );
};

export default App;
