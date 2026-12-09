 // src/Blog.js
import React from 'react';
import './Blog.css'; // Optional: for styling

const Blog = () => {
    const blogPosts = [
        {
            id: 1,
            title: "The Future of E-Commerce",
            date: "February 10, 2025",
            excerpt: "E-commerce is evolving rapidly. In this blog, we explore the trends that are shaping the future of online shopping.",
            image: " https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExend5dGJvbHF4NWprZmFyb3Rid2FtcmMyaXp1ZjcyYmprdm9iYzR1ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/QW534qz1UEL6qKfv0r/200.webp" // GIF for the first post
        },
        {
            id: 2,
            title: "Top 10 Tips for Online Shopping",
            date: "February 10, 2025",
            excerpt: "Online shopping can be overwhelming. Here are our top 10 tips to make your shopping experience smoother and more enjoyable.",
            image:  "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExeXQ4M3o5ZDR1NWNrZ3diY3VpZjM5M2NkYTlhYnRwdWZzMDNybHdueSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/MEgGD8bV72hfq/200.webp" // GIF for the second post
        },
        {
            id: 3,
            title: "How to Choose the Right Product",
            date: "February 10, 2025",
            excerpt: "With so many options available, choosing the right product can be challenging. This blog provides insights on how to make the best choice.",
            image: " https://media0.giphy.com/media/43OKja0fROZxpFoQeg/200.webp?cid=790b7611yt83z9d4u5ckgwbcuif393cda9abtpufs03rlwny&ep=v1_gifs_search&rid=200.webp&ct=g" // GIF for the third post
        }
    ];

    return (
        <div className="blog">
            <h1 className="blog-title">Our Blog</h1>
            <div className="blog-posts">
                {blogPosts.map(post => (
                    <div key={post.id} className="blog-post">
                        <img src={post.image} alt={post.title} className="blog-image" />
                        <h2 className="blog-post-title">{post.title}</h2>
                        <p className="blog-post-date">{post.date}</p>
                        <p className="blog-post-excerpt">{post.excerpt}</p>
                        <button className="read-more-button">Read More</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Blog;