import React, { useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Badge,
  IconButton,
  List,
  ListItem,
  ListItemText
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DeleteIcon from "@mui/icons-material/Delete";

function App() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Nike Vintage 90s Baggy Trackpants", price: 3000 },
    { id: 2, name: "Adidas Classic Trackpants", price: 1800 },
    { id: 3, name: "Vintage Oakley Side Bag", price: 2800 },
    { id: 4, name: "AND1 Y2K Basketball Short", price: 750 }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <Container maxWidth="md" style={{ marginTop: "30px" }}>
      <Typography variant="h4" gutterBottom>
        Marketplace
      </Typography>

      {/* Cart Icon */}
      <IconButton>
        <Badge badgeContent={cart.length} color="secondary">
          <ShoppingCartIcon fontSize="large" />
        </Badge>
      </IconButton>

      {/* Product List */}
      <Grid container spacing={3} style={{ marginTop: "20px" }}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} key={product.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography variant="body2">₱{product.price}</Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => addToCart(product)}
                  style={{ marginTop: "10px" }}
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Cart List */}
      <Typography variant="h5" style={{ marginTop: "30px" }}>
        Cart
      </Typography>
      <List>
        {cart.map((item, index) => (
          <ListItem
            key={index}
            secondaryAction={
              <IconButton edge="end" color="error" onClick={() => removeFromCart(index)}>
                <DeleteIcon />
              </IconButton>
            }
          >
            <ListItemText primary={item.name} secondary={`₱${item.price}`} />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}

export default App;
