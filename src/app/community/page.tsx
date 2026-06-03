'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Post {
  id: number;
  title: string;
  author: string;
  category: string;
  likes: number;
  comments: number;
  date: string;
}

const initialPosts: Post[] = [
  {
    id: 1,
    title: 'Highly recommend Zayka in Decatur for their chicken biryani. Verified hand slaughter!',
    author: 'Amina J.',
    category: 'Recommendations',
    likes: 24,
    comments: 8,
    date: '2 hours ago'
  },
  {
    id: 2,
    title: 'Are there any halal food festivals coming to the Atlanta area this summer?',
    author: 'Tariq K.',
    category: 'Events',
    likes: 15,
    comments: 12,
    date: '5 hours ago'
  },
  {
    id: 3,
    title: 'Can anyone confirm if the beef burgers at Artisan Burgers Buckhead are still HMS certified?',
    author: 'Sufyan H.',
    category: 'Q&A / Status',
    likes: 9,
    comments: 5,
    date: '1 day ago'
  },
  {
    id: 4,
    title: 'Midtown Halal Grocer has fresh dates and international items stocked for early Ramadan prep.',
    author: 'Yasmin M.',
    category: 'Deals & Groceries',
    likes: 31,
    comments: 3,
    date: '2 days ago'
  }
];

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [newTitle, setNewTitle] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Recommendations');
  const [message, setMessage] = useState('');

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newPost: Post = {
      id: posts.length + 1,
      title: newTitle.trim(),
      author: 'You (Local Foodie)',
      category: selectedCategory,
      likes: 1,
      comments: 0,
      date: 'Just now'
    };

    setPosts([newPost, ...posts]);
    setNewTitle('');
    setMessage('Discussion started successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleLike = (id: number) => {
    setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col font-sans selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-3 bg-white/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-lg w-full">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden">
            <img
              className="w-full h-full object-cover"
              alt="Halal Circle ATL Logo"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdsD9ojyenUCU7pLDbYi2bJog1F_zIUQz-OWvcwkC-BjsWIk4h7nmjVmq3wyp-j2_FJ-TTQ49zyRkrX4VJZkHHSfh8wys1CO__oENgriKphwVM8VbA01Sqs4KK-cJglFrHWyl_8cMjnJGcW176lMIacJxiOgE2yQL5Ja13mkP4HvfJy35SCzVmTYW_EXxyi2yGaHHR1xKc2F91Wm6o8JXCgOa9C55mydd1OASeukW7dNasIaFyt2IIk-MpCkd6n8dArYeALHdWxqH8"
            />
          </div>
          <span className="font-extrabold tracking-tight text-on-surface text-xl">Halal Circle ATL</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/">
            Directory
          </Link>
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/search">
            Interactive Map
          </Link>
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/premium">
            Pricing
          </Link>
          <Link className="text-sm font-semibold text-primary border-b-2 border-primary pb-1 transition-all" href="/community">
            Community
          </Link>
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/about">
            About Us
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/signin" className="hidden lg:block px-6 py-2 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-primary/5 transition-all">
            Sign In
          </Link>
          <Link href="/listings/new" className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold hover:scale-105 active:scale-95 transition-all shadow-md shadow-primary/20">
            Add Listing
          </Link>
        </div>
      </nav>

      {/* Main Container */}
      <main className="pt-28 pb-20 flex-grow max-w-[1000px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
        {/* Left Column: Discussion board list (2/3 size) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center mb-2">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-on-surface">Community Forum</h1>
              <p className="text-xs text-on-surface-variant mt-1">Share recommendations, Q&A, and discuss food culture in Atlanta.</p>
            </div>
          </div>

          {message && (
            <div className="bg-primary/10 border border-primary/20 text-primary p-4 rounded-2xl text-xs font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-base">check_circle</span>
              {message}
            </div>
          )}

          {/* Posts Feed */}
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-white border border-outline-variant/30 rounded-2xl p-6 space-y-4 hover:border-primary/20 transition-all shadow-sm">
                <div className="flex items-center justify-between text-xs text-on-surface-variant">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">{post.category}</span>
                  <div className="flex gap-2">
                    <span className="font-semibold text-on-surface">{post.author}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>
                </div>
                <h3 className="text-base font-bold text-on-surface leading-snug">{post.title}</h3>
                <div className="flex gap-4 pt-2 border-t border-outline-variant/10 text-xs">
                  <button 
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors font-semibold"
                  >
                    <span className="material-symbols-outlined text-base">thumb_up</span>
                    <span>{post.likes} Likes</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors font-semibold">
                    <span className="material-symbols-outlined text-base">chat_bubble</span>
                    <span>{post.comments} Comments</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Start Discussion Form & Sidebar */}
        <div className="space-y-6">
          <div className="bg-white border border-outline-variant/30 rounded-3xl p-6 shadow-lg shadow-on-primary-fixed-variant/5">
            <h3 className="text-base font-bold text-on-surface mb-4">Start a Discussion</h3>
            <form onSubmit={handlePostSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-on-surface-variant" htmlFor="category">Category</label>
                <select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-surface border border-outline-variant/40 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                >
                  <option value="Recommendations">Recommendations</option>
                  <option value="Events">Events</option>
                  <option value="Q&A / Status">Q&A / Status</option>
                  <option value="Deals & Groceries">Deals & Groceries</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-on-surface-variant" htmlFor="title">Discussion Title</label>
                <textarea
                  id="title"
                  rows={4}
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="What's on your mind? Share halal updates..."
                  className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-primary text-on-primary text-xs font-bold rounded-xl hover:scale-102 active:scale-98 transition-all hover:shadow-lg hover:shadow-primary/20"
              >
                Post to Feed
              </button>
            </form>
          </div>

          {/* Guidelines info card */}
          <div className="bg-white border border-outline-variant/30 rounded-3xl p-6 text-center space-y-3">
            <span className="material-symbols-outlined text-outline text-3xl">gavel</span>
            <h4 className="text-sm font-bold text-on-surface">Community Standards</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              To keep this space helpful and respectful, please focus discussions on verifying halal statuses, sharing recommendations, or asking community questions. Be kind and constructive!
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-16 px-10 grid grid-cols-1 md:grid-cols-4 gap-8 bg-surface-container-lowest border-t border-outline-variant/10">
        <div className="flex flex-col gap-6">
          <span className="text-xl font-extrabold tracking-tight text-on-surface">Halal Circle ATL</span>
          <p className="text-sm text-on-surface-variant max-w-xs leading-relaxed">
            Elevating the metropolitan halal experience through community-driven verification and premium discovery.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-bold text-primary mb-6 uppercase tracking-widest">Platform</h4>
          <ul className="flex flex-col gap-4">
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/search">Directory Search</Link></li>
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/search">Interactive Map</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-primary mb-6 uppercase tracking-widest">Company</h4>
          <ul className="flex flex-col gap-4">
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/about">About Us</Link></li>
            <li><a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Contact Support</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-primary mb-6 uppercase tracking-widest">Legal</h4>
          <ul className="flex flex-col gap-4">
            <li><a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
