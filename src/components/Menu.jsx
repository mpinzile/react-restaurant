import {useState} from 'react';

export default function Menu() {
    const [menu, setMenu] = useState([]);
    const [menuItemName, setMenuItemName] = useState('');
    const [menuItemPrice, setMenuItemPrice] = useState(0);

    const menuItemList = menu.map(item  => <li>{item.name} -  {item.price}</li>)

    const addMenuItem = () => {
        if(menuItemName && menuItemPrice){
            setMenu([...menu, {name: menuItemName, price: menuItemPrice}])
            setMenuItemName('')
            setMenuItemPrice(0)
        }
    }
    return (
        <div>
            <h1>ReactJS Restaurant</h1>
            <p>Comprehensive list of our menu</p>
            <div>
                <input type="text" value={menuItemName} name="menu_item" placeholder="New menu item" onChange={(e) => setMenuItemName(e.target.value)}/>
                <input type="number" value={menuItemPrice} name="price" placeholder="Price" min="0" onChange={(e) => setMenuItemPrice(parseFloat(e.target.value))}/>
                <button onClick={addMenuItem}>Add</button>
            </div>
            <div>
                <p>Our menu</p>
                <div>
                    {menuItemList}
                </div>
            </div>
        </div>
    )
}