import type { Metadata } from "next";

export const metadata:Metadata = {
 title: 'Princing',
 description: 'Discover own amazing princing',
};

const page = () => {
  return (
    <>
        <span className='text-7xl'>
            Pricing
        </span>
    </>
  )
}
export default page;