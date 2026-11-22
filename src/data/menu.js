import greekSalad from '../assets/greek-salad.svg'
import bruschetta from '../assets/bruschetta.svg'
import lemonDessert from '../assets/lemon-dessert.svg'
import grilledFish from '../assets/grilled-fish.svg'
import pasta from '../assets/pasta.svg'
import lambKebab from '../assets/lamb-kebab.svg'
import hummus from '../assets/hummus.svg'
import baklava from '../assets/baklava.svg'

// Every dish on the menu. `featured: true` dishes also appear on the homepage.
export const menu = [
  {
    id: 'greek-salad',
    category: 'Starters',
    name: 'Greek Salad',
    price: '$12.99',
    image: greekSalad,
    featured: true,
    description:
      'The famous Greek salad of crispy lettuce, peppers, olives and our Chicago-style feta cheese, garnished with crunchy garlic and rosemary croutons.',
  },
  {
    id: 'bruschetta',
    category: 'Starters',
    name: 'Bruschetta',
    price: '$5.99',
    image: bruschetta,
    featured: true,
    description:
      'Our bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
  },
  {
    id: 'hummus',
    category: 'Starters',
    name: 'Hummus & Warm Pita',
    price: '$6.50',
    image: hummus,
    description: 'Creamy chickpea hummus with tahini, lemon and olive oil, served with warm pita bread.',
  },
  {
    id: 'grilled-fish',
    category: 'Mains',
    name: 'Grilled Fish',
    price: '$20.00',
    image: grilledFish,
    description: 'Fresh sea bass grilled over charcoal, served with lemon, herbs and roasted vegetables.',
  },
  {
    id: 'pasta',
    category: 'Mains',
    name: 'Lemon Garlic Pasta',
    price: '$18.99',
    image: pasta,
    description: 'Linguine tossed with garlic, olive oil, cherry tomatoes, parsley and a squeeze of lemon.',
  },
  {
    id: 'lamb-kebab',
    category: 'Mains',
    name: 'Lamb Kebab',
    price: '$22.50',
    image: lambKebab,
    description: 'Marinated lamb skewers with grilled peppers and onions, served with rice and yoghurt sauce.',
  },
  {
    id: 'lemon-dessert',
    category: 'Desserts',
    name: 'Lemon Dessert',
    price: '$5.00',
    image: lemonDessert,
    featured: true,
    description:
      "This comes straight from grandma's recipe book. Every last ingredient has been sourced and is as authentic as can be imagined.",
  },
  {
    id: 'baklava',
    category: 'Desserts',
    name: 'Baklava',
    price: '$6.00',
    image: baklava,
    description: 'Layers of crisp filo pastry filled with chopped nuts and sweetened with honey syrup.',
  },
]

export const menuCategories = ['Starters', 'Mains', 'Desserts']
export const featuredDishes = menu.filter((dish) => dish.featured)
