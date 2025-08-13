import React, { useState } from 'react';
import { Search, Filter, ExternalLink, Clock, User, Tag } from 'lucide-react';
import Card, { CardContent, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

// Mock articles data
const articles = [
  {
    id: 1,
    title: "Understanding COVID-19: Symptoms, Prevention, and Treatment",
    excerpt: "Comprehensive guide to COVID-19, including latest information on symptoms, prevention strategies, and available treatments.",
    author: "World Health Organization",
    publishedAt: "2024-01-15",
    readTime: "8 min read",
    category: "Infectious Diseases",
    tags: ["COVID-19", "Prevention", "Treatment", "WHO"],
    source: "WHO",
    verified: true,
    image: "https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 2,
    title: "Heart Disease Prevention: A Complete Guide",
    excerpt: "Learn about risk factors, lifestyle changes, and preventive measures to maintain cardiovascular health.",
    author: "National Heart Institute",
    publishedAt: "2024-01-10",
    readTime: "12 min read",
    category: "Cardiovascular Health",
    tags: ["Heart Disease", "Prevention", "Lifestyle", "NIH"],
    source: "NIH",
    verified: true,
    image: "https://images.pexels.com/photos/433267/pexels-photo-433267.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 3,
    title: "Mental Health Awareness: Breaking the Stigma",
    excerpt: "Understanding mental health conditions, recognizing symptoms, and finding appropriate support resources.",
    author: "Mental Health Foundation",
    publishedAt: "2024-01-08",
    readTime: "10 min read",
    category: "Mental Health",
    tags: ["Mental Health", "Awareness", "Support", "Stigma"],
    source: "WHO",
    verified: true,
    image: "https://images.pexels.com/photos/1906803/pexels-photo-1906803.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 4,
    title: "Diabetes Management: Diet and Lifestyle Tips",
    excerpt: "Practical advice for managing diabetes through proper nutrition, exercise, and monitoring blood sugar levels.",
    author: "American Diabetes Association",
    publishedAt: "2024-01-05",
    readTime: "15 min read",
    category: "Endocrine Disorders",
    tags: ["Diabetes", "Diet", "Management", "Lifestyle"],
    source: "NIH",
    verified: true,
    image: "https://images.pexels.com/photos/6823543/pexels-photo-6823543.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 5,
    title: "Vaccination Schedule for Adults",
    excerpt: "Complete guide to adult vaccination schedules, including recommended vaccines and timing.",
    author: "Centers for Disease Control",
    publishedAt: "2024-01-03",
    readTime: "6 min read",
    category: "Preventive Medicine",
    tags: ["Vaccination", "Adults", "Prevention", "CDC"],
    source: "WHO",
    verified: true,
    image: "https://images.pexels.com/photos/3786156/pexels-photo-3786156.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 6,
    title: "Women's Health: Essential Screenings by Age",
    excerpt: "Age-specific health screening recommendations for women, including mammograms, pap smears, and bone density tests.",
    author: "Women's Health Institute",
    publishedAt: "2024-01-01",
    readTime: "9 min read",
    category: "Women's Health",
    tags: ["Women's Health", "Screening", "Prevention"],
    source: "NIH",
    verified: true,
    image: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400"
  }
];

const categories = [
  "All",
  "Infectious Diseases",
  "Cardiovascular Health",
  "Mental Health",
  "Endocrine Disorders",
  "Preventive Medicine",
  "Women's Health"
];

export default function ArticlesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const filteredArticles = articles
    .filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      }
      return a.title.localeCompare(b.title);
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Verified Health Articles
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Access curated health information from WHO, NIH, and other trusted medical sources.
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles, topics, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:text-gray-100"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="lg:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:text-gray-100"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="lg:w-48">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:text-gray-100"
              >
                <option value="newest">Newest First</option>
                <option value="alphabetical">Alphabetical</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Articles Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Card key={article.id} hover className="h-full flex flex-col">
              {/* Article Image */}
              <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-t-lg overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Article Content */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Category and Source Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200">
                    {article.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    {article.verified && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-success-100 dark:bg-success-900 text-success-800 dark:text-success-200">
                        ✓ {article.source}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 flex-1 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Meta Information */}
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-4">{article.author}</span>
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{article.readTime}</span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {article.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                    >
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Read More Button */}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  icon={ExternalLink}
                  iconPosition="right"
                >
                  Read Article
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No articles found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Try adjusting your search terms or filters to find more articles.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Load More Button */}
      {filteredArticles.length > 0 && (
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Articles
          </Button>
        </div>
      )}
    </div>
  );
}