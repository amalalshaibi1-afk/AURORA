export const cafes = [
  {
    slug: 'maison-olea', name: 'Maison Olea', subtitle: 'A Mediterranean coffee house',
    location: 'Muscat, Oman', description: 'A slower kind of morning. Thoughtful coffee, fresh bakes and little moments worth keeping.',
    mark: 'MO', theme: 'olea',
    cover: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1600&q=85',
    categories: [
      { id: 'coffee', name: 'Coffee', items: [
        { name: 'Olea Signature Latte', description: 'Double espresso, silky milk, a touch of vanilla.', price: '2.400', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85' },
        { name: 'Spanish Latte', description: 'Espresso with gently sweetened milk.', price: '2.600', image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=85' },
        { name: 'Iced Matcha', description: 'Stone-ground matcha, milk and ice.', price: '2.800', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=85' }
      ]},
      { id: 'bakery', name: 'Bakery', items: [
        { name: 'Butter Croissant', description: 'Golden, flaky and baked fresh each morning.', price: '1.700', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85' },
        { name: 'Pistachio Cake', description: 'Soft sponge with pistachio cream.', price: '2.900', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85' }
      ]}
    ]
  },
  {
    slug: 'noir-coffee', name: 'NOIR Coffee', subtitle: 'Coffee after dark',
    location: 'Muscat, Oman', description: 'Bold brews, deep tones and a modern ritual made for the curious.',
    mark: 'N.', theme: 'noir',
    cover: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=85',
    categories: [
      { id: 'espresso', name: 'Espresso Bar', items: [
        { name: 'Noir Flat White', description: 'Rich double ristretto with textured milk.', price: '2.300', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85' },
        { name: 'Black Tonic', description: 'Cold espresso, tonic and a citrus finish.', price: '2.600', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85' }
      ]},
      { id: 'small-bites', name: 'Small Bites', items: [
        { name: 'Chocolate Cookie', description: 'Dark chocolate, crisp edges, soft centre.', price: '1.400', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85' },
        { name: 'Burnt Cheesecake', description: 'Creamy centre with a caramelised top.', price: '2.700', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85' }
      ]}
    ]
  }
];