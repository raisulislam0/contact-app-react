import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ContactProvider } from './context';
import { Navbar, ContactList, AddContact, EditContact, ShowContact } from './components';
import './App.css';

function App() {
  return (
    <ContactProvider>
      <Router>
        <div className="App">
          <Navbar />
          
          <Routes>
            <Route path="/" element={<ContactList />} />
            <Route path="/add" element={<AddContact />} />
            <Route path="/edit/:id" element={<EditContact />} />
            <Route path="/show/:id" element={<ShowContact />} />
          </Routes>
        </div>
      </Router>
    </ContactProvider>
  );
}

export default App;






