import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  // const location = useLocation();

  return (
    <nav class="navbar navbar-expand-lg navbar-light">
      <div class="container">
        <a class="navbar-brand text-uppercase" href="/">
          <strong>Contact</strong> App
        </a>
      </div>
    </nav>
  );
};

export default Navbar;