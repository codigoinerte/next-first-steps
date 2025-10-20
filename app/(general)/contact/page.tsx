import type { Metadata } from "next";

export const metadata:Metadata = {
 title: 'Contact page',
 description: 'Contact page for more information',
};

const contact = () => {
  return (
    <>
        <span className='text-7xl'>
            Contact
        </span>
    </>
  )
}
export default contact;