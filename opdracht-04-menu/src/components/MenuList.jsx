import MenuItem from './MenuItem';
import menu from '../data.js'
import { useState } from 'react';
const MenuList = () => {

    const [dishes, setDishes] = useState(menu);

    return ( 
        <section>
            {dishes.map(dish => (
                <MenuItem key={dish.id} title={dish.title} price={dish.price} img={dish.img} desc={dish.desc} />
            ))}
        </section>
     );
}
 
export default MenuList;