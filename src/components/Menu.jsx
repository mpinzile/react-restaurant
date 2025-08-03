import { useState } from 'react';

export default function Menu() {
    const [menu, setMenu] = useState([]);
    const [menuItemName, setMenuItemName] = useState('');
    const [menuItemPrice, setMenuItemPrice] = useState(0);

    const menuItemList = menu.map((item, index) => (
        <li className="menu-item" key={index}>
            {item.name} - {item.price}
        </li>
    ));

    const addMenuItem = () => {
        if (menuItemName && menuItemPrice) {
            setMenu([...menu, { name: menuItemName, price: menuItemPrice }]);
            setMenuItemName('');
            setMenuItemPrice(0);
        }
    };

    return (
        <div className="menu-container">
            <h1 className="menu-heading">ReactJS Restaurant</h1>
            <p className="menu-description">Comprehensive list of our menu</p>

            <div className="menu-form">
                <input
                    type="text"
                    className="menu-input"
                    value={menuItemName}
                    name="menu_item"
                    placeholder="New menu item"
                    onChange={(e) => setMenuItemName(e.target.value)}
                />
                <input
                    type="number"
                    className="menu-input"
                    value={menuItemPrice}
                    name="price"
                    placeholder="Price"
                    min="0"
                    onChange={(e) => setMenuItemPrice(parseFloat(e.target.value))}
                />
                <button className="menu-button" onClick={addMenuItem}>Add</button>
            </div>

            <div className="menu-list-container">
                <p className="menu-list-title">Our menu</p>
                {
                    (menuItemList.length === 0) ? <p className="menu-list-empty">No menu items at the moment</p>: <ul className="menu-list">{menuItemList}</ul>
                }
            </div>
        </div>
    );
}