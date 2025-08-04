/*import React, { Component } from 'react';
import {Menulist} from '../data/data';
import Layout from '../components/Layout/Layout';
import { Box, Card, CardActionArea, CardContent, CardMedia, Typography } from '@mui/material';

const Menu = () => {
  return (
    <Layout>
        <Box sx={{display:'flex', flexWrap:"wrap", justifyContent:'center'}}>
        {
          Menulist.map(menu => (
            <Card sx={{maxWidth:'390px',display:'flex',m:2}}>
              <CardActionArea>
                <CardMedia 
                sx={{minHeight:'400px'}} 
                component={'img'} 
                src={menu.image} 
                alt={menu.name}
                />
                <CardContent>
                  <Typography variant='h5' gutterBottom component={'div'}>
                    {menu.name}
                  </Typography>
                  <Typography variant='body2' gutterBottom component={'div'}>
                    {menu.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          ))
        }
        </Box>
    </Layout>
  )
}

export default Menu;
*/
import React, { useState } from 'react';
import { Menulist } from '../data/data'; // Ensure your data has unique ids
import Layout from '../components/Layout/Layout';
import { Box, Card, CardActionArea, CardContent, CardMedia, Typography, Button, TextField, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const Menu = () => {
  const [cart, setCart] = useState([]);
  const [customerDetails, setCustomerDetails] = useState({ name: '', email: '', address: '' });
  const [totalBillMessage, setTotalBillMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Function to add item to cart
  const addToCart = (menuItem) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(item => item.id === menuItem.id);
      if (existingItemIndex !== -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += 1;
        return newCart;
      } else {
        return [...prevCart, { ...menuItem, quantity: 1 }];
      }
    });
  };

  // Function to remove item from cart
  const removeFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== itemId));
  };

  // Function to update item quantity in cart
  const updateItemQuantity = (itemId, quantity) => {
    setCart((prevCart) => {
      return prevCart.map(item => {
        if (item.id === itemId) {
          return { ...item, quantity: Math.max(1, item.quantity + quantity) }; // Ensure quantity doesn't go below 1
        }
        return item;
      });
    });
  };

  // Function to handle customer detail changes
  const handleCustomerDetailChange = (e) => {
    const { name, value } = e.target;
    setCustomerDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  // Function to calculate the total price of the cart
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  // Function to handle order submission
  const handleSubmitOrder = () => {
    const total = calculateTotal();
    setTotalBillMessage(`Your total bill is: $${total}`);
    // Optionally, log the order details for debugging
    console.log('Order Submitted:', { customer: customerDetails, items: cart, total });
    // Clear cart and customer details after submission
    setCart([]);
    setCustomerDetails({ name: '', email: '', address: '' });
  };

  // Function to filter menu items based on search query
  const filteredMenuItems = Menulist.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout>
      <Box sx={{ m: 2 }}>
        <TextField 
          label="Search Menu" 
          variant="outlined" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ width: '100%' }}
        />
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {filteredMenuItems.map((menu) => (
          <Card key={menu.id} sx={{ maxWidth: '390px', display: 'flex', m: 2 }}>
            <CardActionArea>
              <CardMedia
                sx={{ minHeight: '400px' }}
                component={'img'}
                src={menu.image}
                alt={menu.name}
              />
              <CardContent>
                <Typography variant='h5' gutterBottom component={'div'}>
                  {menu.name}
                </Typography>
                <Typography variant='body2' gutterBottom component={'div'}>
                  {menu.description}
                </Typography>
                <Typography variant='body2' gutterBottom component={'div'}>
                  ${menu.price.toFixed(2)}  {/* Ensure the price is in correct format */}
                </Typography>
                <Button 
                  variant="contained" 
                  onClick={() => addToCart(menu)}
                  sx={{ backgroundColor: 'brown', color: 'white', '&:hover': { backgroundColor: '#5a3c3c' } }}  // Button styling
                >
                  Add to Cart
                </Button>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>

      <Box sx={{ m: 2 }}>
        <Typography variant='h4' gutterBottom component={'div'}>
          Cart
        </Typography>
        {cart.length === 0 ? (
          <Typography variant='body1'>Your cart is empty</Typography>
        ) : (
          cart.map((item) => (
            <Box key={item.id} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', m: 1 }}>
              <Typography variant='body1'>{item.name}</Typography>
              <Typography variant='body1'>
                {item.quantity} x ${item.price.toFixed(2)} = ${(item.quantity * item.price).toFixed(2)}
              </Typography>
              <Box>
                <IconButton onClick={() => updateItemQuantity(item.id, -1)} color="primary">
                  <RemoveIcon />
                </IconButton>
                <IconButton onClick={() => updateItemQuantity(item.id, 1)} color="primary">
                  <AddIcon />
                </IconButton>
                <IconButton onClick={() => removeFromCart(item.id)} color="error">
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Box>
          ))
        )}
        <Typography variant='h6' sx={{ mt: 2 }}>
          Total: ${calculateTotal()}
        </Typography>
      </Box>

      <Box sx={{ m: 2 }}>
        <Typography variant='h4' gutterBottom component={'div'}>
          Customer Details
        </Typography>
        <TextField
          label="Name"
          name="name"
          value={customerDetails.name}
          onChange={handleCustomerDetailChange}
          sx={{ m: 1 }}
        />
        <TextField
          label="Email"
          name="email"
          value={customerDetails.email}
          onChange={handleCustomerDetailChange}
          sx={{ m: 1 }}
        />
        <TextField
          label="Address"
          name="address"
          value={customerDetails.address}
          onChange={handleCustomerDetailChange}
          sx={{ m: 1 }}
        />
        <Button 
          variant="contained" 
          onClick={handleSubmitOrder} 
          sx={{ mt: 2, backgroundColor: 'brown', color: 'white', '&:hover': { backgroundColor: '#5a3c3c' } }}  // Button styling
        >
          Submit Order
        </Button>
      </Box>

      {totalBillMessage && (
        <Box sx={{ m: 2 }}>
          <Typography variant='h5' gutterBottom component={'div'}>
            {totalBillMessage}
          </Typography>
          {cart.length === 0 ? (
            <Typography variant='body1'>No items in the cart</Typography>
          ) : (
            cart.map((item) => (
              <Typography key={item.id} variant='body2'>
                {item.quantity} x {item.name} @ ${item.price.toFixed(2)} each = ${(item.quantity * item.price).toFixed(2)}
              </Typography>
            ))
          )}
        </Box>
      )}
    </Layout>
  );
};

export default Menu;
