// Import your existing db.json data
const db = {
  contacts: [
    {
      id: 1,
      firstName: "Mohammad",
      lastName: "Rahman",
      email: "mohammad.rahman@gmail.com",
      phone: "+880 1711-123456",
      address: "House 45, Road 12, Dhanmondi, Dhaka-1205",
    },
    {
      id: 3,
      firstName: "Abdul",
      lastName: "Karim",
      email: "abdul.karim@hotmail.com",
      phone: "+880 1913-345678",
      address: "Village: Rampur, Post: Savar, Dhaka-1340",
    },
    {
      id: 4,
      firstName: "Rashida",
      lastName: "Begum",
      email: "rashida.begum@gmail.com",
      phone: "+880 1515-456789",
      address: "House 78, Sector 7, Uttara, Dhaka-1230",
    },
    {
      id: 5,
      firstName: "Mizanur",
      lastName: "Islam",
      email: "mizan.islam@outlook.com",
      phone: "+880 1616-567890",
      address: "23/A, Elephant Road, New Market, Dhaka-1205",
    },
    {
      id: 6,
      firstName: "Nasreen",
      lastName: "Akter",
      email: "nasreen.akter@gmail.com",
      phone: "+880 1717-678901",
      address: "House 156, Block B, Bashundhara R/A, Dhaka-1229",
    },
    {
      id: 7,
      firstName: "Shahidul",
      lastName: "Haque",
      email: "shahid.haque@yahoo.com",
      phone: "+880 1818-789012",
      address: "Flat 5A, Rose Garden, Mohammadpur, Dhaka-1207",
    },
    {
      id: 8,
      firstName: "Salma",
      lastName: "Khanom",
      email: "salma.khanom@gmail.com",
      phone: "+880 1919-890123",
      address: "House 89, Road 15, Banani, Dhaka-1213",
    },
    {
      id: 9,
      firstName: "Rafiqul",
      lastName: "Alam",
      email: "rafiq.alam@hotmail.com",
      phone: "+880 1313-901234",
      address: "Village: Manikganj Sadar, Manikganj-1800",
    },
    {
      id: 10,
      firstName: "Ruma",
      lastName: "Sultana",
      email: "ruma.sultana@gmail.com",
      phone: "+880 1414-012345",
      address: "Flat 2C, City Center, Wari, Dhaka-1203",
    },
    {
      id: 11,
      firstName: "Kamal",
      lastName: "Uddin",
      email: "kamal.uddin@yahoo.com",
      phone: "+880 1555-123456",
      address: "House 34, CDA Avenue, Chittagong-4000",
    },
    {
      id: 12,
      firstName: "Shireen",
      lastName: "Ahmed",
      email: "shireen.ahmed@gmail.com",
      phone: "+880 1666-234567",
      address: "Flat 4D, Sea View Tower, GEC Circle, Chittagong-4000",
    },
    {
      id: 13,
      firstName: "Habibur",
      lastName: "Rahman",
      email: "habib.rahman@outlook.com",
      phone: "+880 1777-345678",
      address: "House 67, Zindabazar, Sylhet-3100",
    },
    {
      id: 14,
      firstName: "Taslima",
      lastName: "Nasrin",
      email: "taslima.nasrin@gmail.com",
      phone: "+880 1888-456789",
      address: "Flat 1A, Green Palace, Kazir Dewri, Chittagong-4000",
    },
    {
      id: 15,
      firstName: "Aminul",
      lastName: "Hasan",
      email: "aminul.hasan@yahoo.com",
      phone: "+880 1999-567890",
      address: "House 123, Station Road, Rajshahi-6000",
    },
    {
      id: 16,
      firstName: "Mahmuda",
      lastName: "Khatun",
      email: "mahmuda.khatun@gmail.com",
      phone: "+880 1122-678901",
      address: "Village: Goalanda, Rajbari-7750",
    },
    {
      id: 17,
      firstName: "Delwar",
      lastName: "Hossain",
      email: "delwar.hossain@hotmail.com",
      phone: "+880 1233-789012",
      address: "House 45, Court Station, Kushtia-7000",
    },
    {
      id: 18,
      firstName: "Rehana",
      lastName: "Parvin",
      email: "rehana.parvin@gmail.com",
      phone: "+880 1344-890123",
      address: "Flat 3C, Sunrise Apartment, Agrabad, Chittagong-4100",
    },
    {
      id: 19,
      firstName: "Nurul",
      lastName: "Amin",
      email: "nurul.amin@yahoo.com",
      phone: "+880 1455-901234",
      address: "House 78, Medical Road, Rangpur-5400",
    },
    {
      id: 20,
      firstName: "Farida",
      lastName: "Yasmin",
      email: "farida.yasmin@gmail.com",
      phone: "+880 1566-012345",
      address: "Flat 2B, Lake View, Baridhara DOHS, Dhaka-1206",
    },
    {
      firstName: "Raisul",
      lastName: "Islam",
      email: "raisul.aust1@gmail.com",
      phone: "01731625598",
      address: "farmgate, Dhaka",
      id: 21,
    },
    {
      firstName: "Rafidul",
      lastName: "Islam",
      email: "rafiful@gmail.com",
      phone: "01898490223",
      address: "Mirpur, dhaka",
      id: 22,
    },
  ],
};

exports.handler = async (event, context) => {
  const { httpMethod, path, body } = event;
  const segments = path.split('/').filter(Boolean);
  const contactId = segments[segments.length - 1];

  // Set CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
  };

  // Handle preflight requests
  if (httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    switch (httpMethod) {
      case 'GET':
        if (contactId && contactId !== 'contacts') {
          // Get single contact
          const contact = db.contacts.find(c => c.id === parseInt(contactId));
          if (!contact) {
            return {
              statusCode: 404,
              headers,
              body: JSON.stringify({ error: 'Contact not found' })
            };
          }
          return {
            statusCode: 200,
            headers,
            body: JSON.stringify(contact)
          };
        } else {
          // Get all contacts
          return {
            statusCode: 200,
            headers,
            body: JSON.stringify(db.contacts)
          };
        }

      case 'POST':
        const newContact = JSON.parse(body);
        const newId = Math.max(...db.contacts.map(c => c.id)) + 1;
        const contactToAdd = { ...newContact, id: newId };
        db.contacts.push(contactToAdd);
        return {
          statusCode: 201,
          headers,
          body: JSON.stringify(contactToAdd)
        };

      case 'PUT':
        const updatedContact = JSON.parse(body);
        const index = db.contacts.findIndex(c => c.id === parseInt(contactId));
        if (index === -1) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Contact not found' })
          };
        }
        db.contacts[index] = { ...updatedContact, id: parseInt(contactId) };
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(db.contacts[index])
        };

      case 'DELETE':
        const deleteIndex = db.contacts.findIndex(c => c.id === parseInt(contactId));
        if (deleteIndex === -1) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Contact not found' })
          };
        }
        db.contacts.splice(deleteIndex, 1);
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ message: 'Contact deleted' })
        };

      default:
        return {
          statusCode: 405,
          headers,
          body: JSON.stringify({ error: 'Method not allowed' })
        };
    }
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};