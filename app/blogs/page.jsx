import Link from "next/link";
import React from "react";

export const metadata = {
    title: "Blogs",
    description: "This is blogs page metadata",
  };


const blogs = [
  {
    id: 1,
    title: "Blog 1",
    description: "Blog 1 description",
  },
  {
    id: 2,
    title: "Blog 2",
    description: "Blog 2 description",
  },
  {
    id: 3,
    title: "Blog 3",
    description: "Blog 2 description",
  },
];

const Blogs = () => {
  return (
    <div className="my-5">
      <h2 className="mb-5">This is Blog Pages..</h2>

      <ul>
        {blogs.map((blog) => (
          <li key={blog.id} className="mb-5">
             <Link href={`/blogs/${blog.id}`}>{blog.title} </Link>
            
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blogs;
