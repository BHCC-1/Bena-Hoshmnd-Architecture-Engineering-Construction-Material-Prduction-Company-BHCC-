import React, { useState } from "react";
import { useWebsite } from "../context/WebsiteContext";
import { MessageSquare, Calendar, Search, Hash, ArrowLeft, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const BlogView: React.FC = () => {
  const { content, activeBlogPostId, setActiveBlogPostId, addBlogComment } = useWebsite();
  
  // Blog searching & filtering state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Comment input form state
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentEmail, setCommentEmail] = useState("");
  const [commentContent, setCommentContent] = useState("");
  const [commentSuccess, setCommentSuccess] = useState(false);

  // Mapped engineering categories
  const categories = ["All", "Material Science", "Structural Design", "BIM Technical Guidelines"];

  const handleBackToList = () => {
    setActiveBlogPostId(null);
    setCommentSuccess(false);
    window.scrollTo({ top: 150, behavior: "smooth" });
  };

  const handleCommentSubmit = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentContent.trim()) return;

    addBlogComment(postId, {
      author: commentAuthor,
      email: commentEmail,
      content: commentContent
    });

    setCommentAuthor("");
    setCommentEmail("");
    setCommentContent("");
    setCommentSuccess(true);
    setTimeout(() => setCommentSuccess(false), 5000);
  };

  // Get active selected post
  const activePost = content.posts.find((p) => p.id === activeBlogPostId);

  // Translate category values dynamically to match defaultCMSContent setup
  const translateBlogCategory = (cat: string) => {
    switch (cat) {
      case "Travel Philosophy":
        return "Material Science";
      case "Destinations Review":
        return "Structural Design";
      case "Sailing & Coastline":
        return "BIM Technical Guidelines";
      default:
        return cat;
    }
  };

  // Filter posts based on query and category
  const filteredPosts = content.posts.filter((post) => {
    const postCat = translateBlogCategory(post.category);
    
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "All" || postCat === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Recent posts list (sidebar helper)
  const recentPosts = content.posts.slice(0, 4);

  return (
    <div id="blog-view-wrapper" className="max-w-7xl mx-auto px-5 md:px-10 py-12 pb-20 font-sans text-left">
      
      <AnimatePresence mode="wait">
        {!activeBlogPostId ? (
          /* ================= MASTER BLOG GRID AND SIDEBAR ================= */
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-12 pt-5"
          >
            {/* Page Title */}
            <div className="space-y-2 border-b border-neutral-800 pb-6">
              <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase block font-bold">
                ✦ Industrial Testing & Construction Intelligence ✦
              </span>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase leading-tight">
                BHCC TECHNICAL JOURNAL
              </h1>
              <p className="text-xs md:text-sm text-neutral-400 max-w-3xl leading-relaxed">
                We document concrete compressive stress-testing parameters, automated curing kiln benchmarks, and seismic structural developments across central and northern Afghan projects.
              </p>
            </div>

            {/* Main Column Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left Side: Articles list */}
              <div className="lg:col-span-2 space-y-12">
                
                {filteredPosts.length > 0 ? (
                  <div className="space-y-12">
                    {filteredPosts.map((post) => (
                      <article
                        key={post.id}
                        id={`blog-article-${post.id}`}
                        className="group border border-neutral-800/85 rounded-2xl overflow-hidden bg-neutral-900/40 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-5 gap-6 hover:border-neutral-750 transition-colors"
                      >
                        {/* Article photo */}
                        <div
                          className="md:col-span-2 rounded-xl overflow-hidden aspect-video relative h-full min-h-[160px] cursor-pointer border border-neutral-800"
                          onClick={() => {
                            setActiveBlogPostId(post.id);
                            window.scrollTo({ top: 150, behavior: "smooth" });
                          }}
                        >
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 bg-[#059669]/90 text-xs font-mono text-white uppercase px-2 py-0.5 rounded tracking-wide font-bold">
                            {translateBlogCategory(post.category)}
                          </div>
                        </div>

                        {/* Article content info */}
                        <div className="md:col-span-3 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-3 text-[10px] text-neutral-500 font-mono">
                              <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                              <span>•</span>
                              <span>{post.readTime}</span>
                            </div>

                            <h3
                              onClick={() => {
                                setActiveBlogPostId(post.id);
                                window.scrollTo({ top: 150, behavior: "smooth" });
                              }}
                              className="text-lg font-bold text-neutral-100 hover:text-[#10B981] cursor-pointer transition-colors leading-tight uppercase"
                            >
                              {post.title}
                            </h3>

                            <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                              {post.excerpt}
                            </p>
                          </div>

                          {/* Footer segments */}
                          <div className="flex justify-between items-center pt-3 border-t border-neutral-850">
                            <div className="flex items-center gap-2">
                              <img
                                src={post.authorAvatar}
                                alt={post.authorName}
                                referrerPolicy="no-referrer"
                                className="w-6 h-6 rounded-full object-cover border border-neutral-800"
                              />
                              <span className="text-[10px] font-mono text-neutral-500 uppercase font-semibold">
                                By {post.authorName}
                              </span>
                            </div>

                            <button
                              id={`btn-read-article-${post.id}`}
                              onClick={() => {
                                setActiveBlogPostId(post.id);
                                window.scrollTo({ top: 150, behavior: "smooth" });
                              }}
                              className="text-[10px] uppercase font-bold tracking-widest text-[#10B981] hover:underline flex items-center gap-0.5 cursor-pointer"
                            >
                              <span>Read Entry</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-neutral-900/15 border border-neutral-800 rounded-2xl">
                    <span className="block text-2xl">⚇</span>
                    <p className="text-xs text-neutral-500 font-mono mt-2">
                      No technical entries matching your criteria are currently on file.
                    </p>
                    <button
                      id="btn-reset-blog-search"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("All");
                      }}
                      className="mt-4 px-4 py-2 bg-neutral-900 border border-neutral-800 text-xs font-mono rounded-lg hover:text-[#10B981] text-neutral-300 cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </div>

              {/* Right Side: Sidebar panels */}
              <div className="space-y-8 lg:border-l lg:border-neutral-850 lg:pl-8">
                {/* Search sidebar widget */}
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-300 font-bold text-left">
                    Technical Filter
                  </h4>
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 text-neutral-600" size={14} />
                    <input
                      id="sidebar-blog-search"
                      type="text"
                      placeholder="Type keywords (BIM, Concrete)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-[#10B981]"
                    />
                  </div>
                </div>

                {/* Categories sidebar layout */}
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-300 font-bold text-left">
                    Engineering Sectors
                  </h4>
                  <div className="flex flex-col gap-1 text-xs text-left">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-left py-2 px-3 rounded-lg font-mono transition-colors flex justify-between items-center cursor-pointer ${
                          selectedCategory === cat
                            ? "bg-neutral-800 text-[#10B981] font-bold border-l-2 border-[#10B981] rounded-l-none"
                            : "text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900/40"
                        }`}
                      >
                        <span>{cat}</span>
                        <span className="text-[10px] text-neutral-600">
                          ({cat === "All" ? content.posts.length : content.posts.filter((p) => translateBlogCategory(p.category) === cat).length})
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent posts sidebar list */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-300 font-bold text-left">
                    Latest Technical Logs
                  </h4>
                  <div className="space-y-4">
                    {recentPosts.map((rPost) => (
                      <div
                        key={rPost.id}
                        onClick={() => {
                          setActiveBlogPostId(rPost.id);
                          window.scrollTo({ top: 150, behavior: "smooth" });
                        }}
                        className="flex gap-3 hover:text-[#10B981] transition-colors cursor-pointer group"
                      >
                        <img
                          src={rPost.imageUrl}
                          alt={rPost.title}
                          referrerPolicy="no-referrer"
                          className="w-12 h-10 object-cover rounded-lg shrink-0 border border-neutral-800"
                        />
                        <div className="space-y-0.5 text-left">
                          <span className="block text-[9px] text-neutral-600 font-mono uppercase">{rPost.date}</span>
                          <span className="block text-xs text-neutral-300 group-hover:text-[#10B981] font-bold uppercase tracking-wide line-clamp-1">
                            {rPost.title}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ================= SINGLE JOURNAL ARTICLE PAGE VIEW ================= */
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-10"
          >
            {/* Return row */}
            <button
              id="btn-back-to-blog-grid"
              onClick={handleBackToList}
              className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-neutral-400 hover:text-[#10B981] transition-colors cursor-pointer py-2 focus:outline-none"
            >
              <ArrowLeft size={14} />
              <span>Back to Master Journal</span>
            </button>

            {activePost && (
              <div className="max-w-3xl mx-auto space-y-8 text-left">
                {/* Headers */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase block">
                    ✦ {translateBlogCategory(activePost.category)} • EXCELLENCE SERIES ✦
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white uppercase sm:leading-tight">
                    {activePost.title}
                  </h2>

                  <div className="flex items-center justify-between border-y border-neutral-850 py-4 text-xs font-mono text-neutral-500">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={activePost.authorAvatar}
                        alt={activePost.authorName}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-neutral-800"
                      />
                      <div className="text-left">
                        <strong className="block text-neutral-300 uppercase">{activePost.authorName}</strong>
                        <span className="text-[10px] text-neutral-650 font-bold">Senior Scientist • Technical desk</span>
                      </div>
                    </div>
                    <div className="text-right text-[10px] space-y-0.5 text-neutral-600">
                      <span>FILED ON: {activePost.date}</span>
                      <span className="block">DWELL: {activePost.readTime}</span>
                    </div>
                  </div>
                </div>

                {/* Featured cover image */}
                <div className="h-96 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl relative">
                  <img
                    src={activePost.imageUrl}
                    alt={activePost.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Core content body using safe injection */}
                <div
                  id="journal-post-body"
                  className="prose prose-invert prose-xs text-neutral-300 leading-relaxed font-sans max-w-none space-y-6 text-left"
                  dangerouslySetInnerHTML={{ __html: activePost.content }}
                />

                {/* Tags lists */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-850">
                  {activePost.tags.map((tag) => (
                    <span key={tag} className="text-[9px] font-mono uppercase bg-neutral-900 border border-neutral-800 text-neutral-400 px-2.5 py-1 rounded-md flex items-center gap-0.5">
                      <Hash size={10} className="text-[#10B981]" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* ================= GUEST COMMENTS RECORD ================= */}
                <div className="space-y-6 pt-10 border-t border-neutral-850">
                  <h3 className="text-sm uppercase font-mono tracking-widest text-neutral-300 font-bold flex items-center gap-1.5">
                    <MessageSquare size={16} className="text-[#10B981]" /> 
                    Comments Ledger ({activePost.comments.length})
                  </h3>

                  {/* List of comments */}
                  <div className="space-y-4">
                    {activePost.comments.length > 0 ? (
                      activePost.comments.map((comm) => (
                        <div key={comm.id} className="p-4 bg-neutral-900/60 rounded-xl border border-neutral-850 flex items-start gap-4 text-left">
                          <div className="w-8 h-8 rounded-full bg-neutral-800 text-neutral-400 font-bold text-xs flex items-center justify-center font-mono select-none">
                            {comm.author.charAt(0).toUpperCase()}
                          </div>
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs">
                              <span className="font-bold text-neutral-200">{comm.author}</span>
                              <span className="text-[10px] text-neutral-600 font-mono">({comm.date})</span>
                            </div>
                            <p className="text-xs text-neutral-400 leading-relaxed font-sans">{comm.content}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-[11px] text-neutral-600 font-mono italic">
                        No previous engineering commentary has been registered on this file. Be the first to file.
                      </p>
                    )}
                  </div>

                  {/* Comments addition Form */}
                  <form onSubmit={(e) => handleCommentSubmit(e, activePost.id)} className="space-y-4 p-5 bg-neutral-900 border border-neutral-800 rounded-2xl text-left">
                    <div className="space-y-1 text-left">
                      <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-300 font-bold">
                        Add Technical Commentary
                      </h4>
                      <p className="text-[10px] text-neutral-500 font-mono">
                        Your professional email is shielded from other guests. Full peer moderation is active.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono">Your Name / Title</label>
                        <input
                          id="comment-input-name"
                          type="text"
                          required
                          placeholder="Eng. Ahmad Fawad"
                          value={commentAuthor}
                          onChange={(e) => setCommentAuthor(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-100 rounded-lg px-3 py-2 focus:outline-none focus:border-[#10B981]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono">Professional Email Address</label>
                        <input
                          id="comment-input-email"
                          type="email"
                          required
                          placeholder="fawad@kabul-civil.af"
                          value={commentEmail}
                          onChange={(e) => setCommentEmail(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-100 rounded-lg px-3 py-2 focus:outline-none focus:border-[#10B981]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono">Your Technical Commentary Text</label>
                      <textarea
                        id="comment-input-text"
                        required
                        rows={3}
                        placeholder="Share your technical notes, design recommendations, or quality assurance observations directly..."
                        value={commentContent}
                        onChange={(e) => setCommentContent(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-100 rounded-lg p-3 focus:outline-none focus:border-[#10B981] resize-none"
                      />
                    </div>

                    {commentSuccess && (
                      <p id="comment-status-success" className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                        <Sparkles size={12} /> Tech observation logged. Waiting administrative index validation.
                      </p>
                    )}

                    <div className="flex justify-end pt-2">
                      <button
                        id="btn-comment-submit"
                        type="submit"
                        className="bg-[#059669] hover:bg-[#10B981] text-white px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center gap-1 transition-all active:scale-95"
                      >
                        <Send size={12} />
                        <span>Publish Commentary</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
