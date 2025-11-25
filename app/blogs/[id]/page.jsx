
import { notFound } from 'next/navigation';
import React from 'react';


const BlogDetails = async({params}) => {
    const { id } = await params;
    // console.log(id)
    
    if(id === "4"){
        notFound();
    }

    return (
        <div>
            <h1>This is Blog Details Page: {id}</h1>
        </div>
    );
};

export default BlogDetails;