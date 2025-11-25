import Link from 'next/link';
import React from 'react';

const AboutLayout = ({children}) => {
    return (
        <div>
            <nav> 
          <ul className="flex gap-5 font-bold py-2 mt-5   ">
    
            <li> <Link href="/about/education">Education</Link></li>
            <li> <Link href="/about/mission">Mission</Link></li>
            <li> <Link href="/about/vision">Vision</Link></li>
          </ul>
        </nav>

            {children}
        </div>
    );
};

export default AboutLayout;