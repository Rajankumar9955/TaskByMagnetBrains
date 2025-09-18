import React from 'react'
import { ShoppingCart } from 'lucide-react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const ProductData = useSelector(state => state.addtoCart.cart);

    const navigate = useNavigate();
    const cartItem=()=>{
        navigate("/cartitems")
    }
    const insertPage=()=>{
        navigate("/insertProduct")
    }
    return (
        <>
        <section className='flex items-center justify-between w-full mb-2 shadow-md'>
            <div className='font-bold pl-4 cursor-pointer' onClick={insertPage}>
                Insert
            </div>
            <div className='raj'  onClick={cartItem}>
                <ShoppingCart /><sup className='border rounded-full h-5 w-5 flex items-center justify-center font-black p-2'>{ProductData.length}</sup>
            </div>
        </section>
        </>
    )
}

export default Navbar