// The made-up restaurants in the "How it works" overview on the Ordering page.
// Each gets its own ordering site design; the platform behind them (payments, kitchen, dashboard, concierge) is the same.
export type Dish = { id: string; name: string; sub?: string; price: number; veg?: boolean; plate: [string, string, string] };
export type Demo = {
  id: string;
  name: string;
  kind: string;
  where: string;
  hours: string;
  ready: string;
  layout: 'board' | 'list' | 'grill';
  sections: { title: string; dishes: Dish[] }[];
};

export const demos: Demo[] = [
  {
    id: 'kopi',
    name: 'Kopi Seven',
    kind: 'Kopitiam',
    where: 'Pickup at the counter',
    hours: '7am to 3pm, every day',
    ready: 'Ready in about 10 min',
    layout: 'board',
    sections: [
      {
        title: 'Today',
        dishes: [
          { id: 'kaya', name: 'Kaya toast set', sub: '2 soft-boiled eggs, kopi or teh', price: 5.2, veg: true, plate: ['#E9A23B', '#F7E3B5', '#6B3E1F'] },
          { id: 'lemak', name: 'Nasi lemak', sub: 'Fried chicken wing, sambal', price: 6.0, plate: ['#F5F1E6', '#C8361E', '#3E7D3A'] },
          { id: 'siam', name: 'Mee siam', sub: 'Tangy gravy, lime, egg', price: 5.5, plate: ['#E06A3A', '#F3C9A0', '#F7F2E4'] },
          { id: 'kueh', name: 'Chwee kueh', sub: 'Four pieces, chye poh', price: 3.0, veg: true, plate: ['#F4F0E6', '#9C6B3B', '#E9E1CF'] },
          { id: 'kopic', name: 'Kopi C', sub: 'Hot or iced', price: 1.8, veg: true, plate: ['#7A4A28', '#D9B58C', '#F5EBDD'] },
          { id: 'tarik', name: 'Teh tarik', sub: 'Pulled, frothy', price: 2.0, veg: true, plate: ['#C98B4E', '#F0D9B8', '#FFF8EE'] },
        ],
      },
    ],
  },
  {
    id: 'fern',
    name: 'Fern & Flour',
    kind: 'Brunch café',
    where: 'Pickup or your table',
    hours: '8am to 5pm, closed Mondays',
    ready: 'Ready in about 15 min',
    layout: 'list',
    sections: [
      {
        title: 'Brunch',
        dishes: [
          { id: 'eggs', name: 'Sourdough & soft eggs', sub: 'Brown butter, chives', price: 16, veg: true, plate: ['#F6D36B', '#C79A5B', '#7FA46A'] },
          { id: 'pandan', name: 'Pandan french toast', sub: 'Gula melaka, coconut cream', price: 15, veg: true, plate: ['#7FB069', '#E8C07D', '#F7F0DF'] },
          { id: 'shroom', name: 'Mushroom toast', sub: 'Miso, ricotta, thyme', price: 17, veg: true, plate: ['#8B6A4E', '#E9E1D2', '#5C7A4A'] },
          { id: 'salmon', name: 'Smoked salmon bowl', sub: 'Rice, cucumber, ikura', price: 19, plate: ['#F08A5D', '#F5EEDC', '#6FA36B'] },
        ],
      },
      {
        title: 'Coffee',
        dishes: [
          { id: 'flat', name: 'Flat white', price: 6, veg: true, plate: ['#B98858', '#F3E6D3', '#FFFFFF'] },
          { id: 'oat', name: 'Iced oat latte', price: 7, veg: true, plate: ['#D8B98F', '#F7EFE2', '#BFD9E6'] },
        ],
      },
    ],
  },
  {
    id: 'ember',
    name: 'Ember Yard',
    kind: 'Grill & satay bar',
    where: 'Pickup, or delivery by our own riders',
    hours: '5pm to midnight, Tuesday to Sunday',
    ready: 'Ready in about 20 min',
    layout: 'grill',
    sections: [
      {
        title: 'Off the fire',
        dishes: [
          { id: 'chsat', name: 'Chicken satay', sub: '10 sticks, peanut sauce', price: 9, plate: ['#C8692E', '#F2B65C', '#3B2A1E'] },
          { id: 'bfsat', name: 'Beef satay', sub: '10 sticks, ketupat', price: 12, plate: ['#7B3A22', '#E39A4A', '#2B1D16'] },
          { id: 'ray', name: 'Sambal stingray', sub: 'Banana leaf, lime', price: 22, plate: ['#D2401F', '#5E8C3A', '#F0C27A'] },
          { id: 'kang', name: 'Charred kangkong', sub: 'Garlic, chilli', price: 8, veg: true, plate: ['#3F7A34', '#8DBA5A', '#C8401E'] },
          { id: 'high', name: 'Calamansi highball', sub: 'Long, cold', price: 14, veg: true, plate: ['#F5D547', '#FFF6C8', '#9CD3C9'] },
        ],
      },
    ],
  },
];
