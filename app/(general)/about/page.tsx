import type { Metadata } from "next";

export const metadata:Metadata = {
 title: 'SEO Title',
 description: 'SEO Title',
 keywords: ['About page', 'Fredy', 'información', '...'],

};



const page = () => {
    return (
        <>
            <span className='text-7xl'>
                About page
            </span>
        </>
    )
}

export default page;