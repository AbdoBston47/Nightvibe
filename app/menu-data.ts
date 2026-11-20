export type AddOn = { name: string; price: number };

export type MenuItem = {
  id: string;
  category: string;
  name: string;
  description: string;
  price: number;
  ingredients: string[];
  addOns?: AddOn[];
  glutenFree?: number;
  lessCheese?: boolean;
};

const pizzaAddOns: AddOn[] = [
  { name: 'Ost', price: 15 }, { name: 'Grana Padano', price: 15 },
  { name: 'Kyckling', price: 40 }, { name: 'Mild salami', price: 25 },
  { name: 'Prosciutto cotto', price: 30 }, { name: 'Svamp', price: 15 },
  { name: 'Vegansk ost', price: 15 }, { name: 'Ruccola', price: 10 },
  { name: 'Oxfilé', price: 50 },
];

const pastaAddOns: AddOn[] = [
  { name: 'Extra pasta', price: 20 }, { name: 'Färsk vitlök', price: 10 },
  { name: 'Pesto', price: 15 }, { name: 'Pinjenötter', price: 20 },
  { name: 'Grana Padano', price: 15 }, { name: 'Burrata', price: 39 },
  { name: 'Kyckling', price: 40 }, { name: 'Svamp', price: 15 },
];

const saladAddOns: AddOn[] = [
  { name: 'Avokado', price: 20 }, { name: 'Halloumi', price: 30 },
  { name: 'Kyckling', price: 40 }, { name: 'Falafel', price: 25 },
  { name: 'Räkor', price: 45 }, { name: 'Fetaost', price: 15 },
];

const make = (id: string, category: string, name: string, price: number, ingredients: string[], options: Partial<MenuItem> = {}): MenuItem => ({
  id, category, name, price, ingredients,
  description: ingredients.join(', '),
  ...options,
});

export const menuCategories = [
  'Sallad', 'Pasta', 'Flatbread Pizza', 'Alltid', 'Wraps',
  'Grillade mackor', 'Veganskt', 'Barnmeny', 'Dryck', 'Sött',
];

export const menuItems: MenuItem[] = [
  make('salad-chevre', 'Sallad', 'Chèvre & valnötter sallad', 125, ['Chèvre', 'kålmix', 'sallad', 'tomat', 'rödlök', 'mango', 'granatäpple', 'bönmix', 'honungsrostade valnötter', 'senapsvinägrett', 'gulbetor', 'mâchesallad', 'balsamico'], { addOns: saladAddOns }),
  make('salad-avocado', 'Sallad', 'Avokado & hummussallad', 125, ['avokado', 'kålmix', 'sallad', 'tomat', 'picklad lök', 'mango', 'bönmix', 'grönärtshummus', 'sesamfrön', 'senapsvinägrett', 'vitlökscrème'], { addOns: saladAddOns }),
  make('salad-caesar-chicken', 'Sallad', 'Caesarsallad kyckling', 125, ['kyckling', 'romansallad', 'baconflakes', 'caesardressing', 'tomat', 'Grana Padano', 'krutonger'], { addOns: saladAddOns }),
  make('salad-caesar-shrimp', 'Sallad', 'Caesarsallad räkor', 165, ['räkor', 'romansallad', 'baconflakes', 'caesardressing', 'tomat', 'Grana Padano', 'krutonger'], { addOns: saladAddOns }),
  make('salad-chicken-feta', 'Sallad', 'Kyckling & fetaost sallad', 125, ['kyckling', 'kålmix', 'sallad', 'tomat', 'rödlök', 'mango', 'fetaost', 'bönmix', 'cashewnötter', 'senapsvinägrett', 'vitlökscrème', 'gulbetor'], { addOns: saladAddOns }),
  make('salad-halloumi', 'Sallad', 'Halloumi & avokado sallad', 125, ['kålmix', 'sallad', 'tomat', 'halloumi', 'avokado', 'grönärtshummus', 'mango', 'picklad rödlök', 'bönmix', 'gulbetor', 'senapsvinägrett', 'myntayoghurt'], { addOns: saladAddOns }),
  make('salad-falafel', 'Sallad', 'Falafel & hummus sallad', 125, ['falafel', 'kålmix', 'sallad', 'tomat', 'picklad rödlök', 'bönmix', 'mango', 'grönärtshummus', 'granatäpple', 'senapsvinägrett', 'myntayoghurt'], { addOns: saladAddOns }),
  make('salad-shrimp-avocado', 'Sallad', 'Räkor & avokado sallad', 165, ['sallad', 'kålmix', 'räkor', 'tomat', 'ägg', 'rödlök', 'mango', 'bönmix', 'citron', 'avokado', 'myntayoghurt', 'gulbetor', 'senapsvinägrett'], { addOns: saladAddOns }),

  make('pasta-pesto', 'Pasta', 'Creamy pesto tortiglioni', 155, ['pesto', 'svamp', 'chiliflakes', 'färsk vitlök', 'pinjenötter', 'Grana Padano', 'persilja'], { addOns: pastaAddOns, glutenFree: 20 }),
  make('pasta-monthly', 'Pasta', 'Scampi Piccante', 135, ['scampi', 'sambal', 'citron', 'Grana Padano', 'persilja'], { addOns: pastaAddOns, glutenFree: 20 }),
  make('pasta-chicken-pesto', 'Pasta', 'Kyckling pesto pasta', 169, ['tortiglioni', 'kyckling', 'parmesansås', 'pesto', 'Grana Padano', 'persilja'], { addOns: pastaAddOns, glutenFree: 20 }),
  make('pasta-salsiccia', 'Pasta', 'Salsiccia tryffel tagliatelle', 165, ['salsiccia', 'tryffelsås', 'svamp', 'vitlök', 'chiliflakes', 'Grana Padano', 'persilja'], { addOns: pastaAddOns, glutenFree: 20 }),
  make('pasta-carbonara', 'Pasta', 'Linguini carbonara', 159, ['pancetta', 'parmesansås', 'Grana Padano', 'äggula', 'persilja'], { addOns: pastaAddOns, glutenFree: 20 }),
  make('pasta-alfredo', 'Pasta', 'Chicken Alfredo tagliatelle', 169, ['panerad kyckling', 'parmesan- och citronsås', 'Grana Padano', 'chiliflakes', 'vitlök', 'persilja'], { addOns: pastaAddOns, glutenFree: 20 }),
  make('pasta-beef', 'Pasta', 'Oxfilé tagliatelle', 198, ['tryffelsås', 'oxfilé', 'svamp', 'Grana Padano', 'persilja', 'chiliflakes'], { addOns: pastaAddOns, glutenFree: 20 }),
  make('pasta-scampi', 'Pasta', 'Scampi limone linguini', 179, ['linguini', 'vannameiräkor', 'vitlök', 'chiliflakes', 'parmesan- och citronsås', 'Grana Padano', 'persilja'], { addOns: pastaAddOns, glutenFree: 20 }),
  make('pasta-burrata', 'Pasta', 'Burrata linguini', 159, ['tomatsås', 'chiliflakes', 'vitlök', 'burrata', 'Grana Padano', 'persilja'], { addOns: pastaAddOns, glutenFree: 20 }),
  make('pasta-vodka', 'Pasta', 'Vodka tortiglioni', 159, ['pancetta', 'vodkasås', 'chiliflakes', 'vitlök', 'Grana Padano', 'persilja'], { addOns: pastaAddOns, glutenFree: 20 }),

  make('pizza-margherita', 'Flatbread Pizza', 'Margherita flatbread pizza', 130, ['tomatsås', 'pizzaost', 'Grana Padano', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-monthly', 'Flatbread Pizza', 'Pancetta & Tartufo', 135, ['pizzaost', 'pancetta', 'tryffelcrème', 'krispig grönkål', 'Grana Padano'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-capricciosa', 'Flatbread Pizza', 'Capricciosa flatbread pizza', 145, ['tomatsås', 'pizzaost', 'prosciutto cotto', 'svamp', 'Grana Padano', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-tonno', 'Flatbread Pizza', 'Spicy tonno pizza', 146, ['tomatsås', 'pizzaost', 'rödlök', 'tonfisk', 'chiliflakes', 'aioli', 'Grana Padano', 'persilja'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-funghi', 'Flatbread Pizza', 'Funghi truffle flatbread pizza', 146, ['pizzaost', 'tryffelcrème', 'svamp', 'färsk vitlök', 'havssalt', 'Grana Padano', 'persilja'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-dolce-brie', 'Flatbread Pizza', 'Dolce brie flatbread pizza', 149, ['pizzaost', 'brieost', 'chiliflakes', 'fikonmarmelad', 'honungsrostade valnötter', 'Grana Padano', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-honey-salami', 'Flatbread Pizza', 'Honey salami flatbread pizza', 155, ['pizzaost', 'salami Milano', 'brieost', 'rödlök', 'honung', 'Grana Padano', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-chevre', 'Flatbread Pizza', 'Chèvre flatbread pizza', 159, ['tomatsås', 'pizzaost', 'chèvre', 'päronmarmelad', 'honungsrostade valnötter', 'Grana Padano', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-calzone', 'Flatbread Pizza', 'Calzone deluxe', 159, ['pizzaost', 'prosciutto cotto', 'tomatsås', 'prosciutto crudo', 'körsbärstomat', 'ruccola', 'Grana Padano'], { addOns: pizzaAddOns }),
  make('pizza-diavola', 'Flatbread Pizza', 'Diavola flatbread pizza', 155, ['tomatsås', 'pizzaost', 'rödlök', 'Ventricina salami', 'chiliflakes', 'aioli', 'ruccola', 'Grana Padano'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-salsiccia', 'Flatbread Pizza', 'Salsiccia bianco flatbread pizza', 159, ['tryffelcrème', 'pizzaost', 'rödlök', 'svamp', 'salsiccia', 'Grana Padano', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-bbq-chicken', 'Flatbread Pizza', 'BBQ chicken pizza', 165, ['BBQ-sås', 'pizzaost', 'kyckling', 'jalapeño', 'chiliaioli', 'Grana Padano', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-calabria', 'Flatbread Pizza', 'Spicy Calabria flatbread pizza', 165, ['tomatsås', 'pizzaost', 'nduja', 'salsiccia', 'picklad rödlök', 'chiliaioli', 'Grana Padano', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-prosciutto', 'Flatbread Pizza', 'Prosciutto flatbread pizza', 165, ['tomatsås', 'pizzaost', 'chèvre', 'prosciutto crudo', 'tryffelolja', 'ruccola', 'balsamicoglaze', 'Grana Padano', 'pinjenötter'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-pulled-beef', 'Flatbread Pizza', 'Högreven flatbread pizza', 165, ['BBQ-sås', 'pizzaost', 'pulled beef', 'aioli', 'picklad rödlök', 'jalapeño', 'Grana Padano', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-oxen', 'Flatbread Pizza', 'Oxen flatbread pizza', 179, ['tomatsås', 'pizzaost', 'rödlök', 'svamp', 'oxfilé', 'chiliflakes', 'aioli', 'Grana Padano', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-shrimp', 'Flatbread Pizza', 'Räkan flatbread pizza', 169, ['tomatsås', 'pizzaost', 'räkor', 'chiliaioli', 'ruccola', 'Grana Padano', 'citron'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),
  make('pizza-scampi', 'Flatbread Pizza', 'Scampi bianco pizza', 165, ['pizzaost', 'sambal', 'vitlök', 'vannameiräkor', 'aioli', 'persilja', 'Grana Padano', 'citron'], { addOns: pizzaAddOns, glutenFree: 35, lessCheese: true }),

  make('always-mocca', 'Alltid', 'Moccatallrik', 125, ['kyckling', 'keso', 'bönmix', 'ägg', 'honungsrostade valnötter', 'grönärtshummus', 'kålmix', 'sallad', 'rödlök', 'gulbetor', 'tomat', 'senapsvinägrett'], { addOns: saladAddOns }),
  make('always-bulgur', 'Alltid', 'Grillad kyckling med bulgur', 125, ['kyckling', 'bulgur', 'myntayoghurt', 'kålmix', 'sallad', 'fetaost', 'rödlök', 'gulbetor', 'tomat', 'senapsvinägrett'], { addOns: saladAddOns }),
  make('always-nachos-beef', 'Alltid', 'Nachotallrik nötfärs', 125, ['tortillachips', 'tacofärs', 'sallad', 'cheddarsås', 'salsa', 'gräddfil', 'picklad rödlök', 'jalapeño']),
  make('always-nachos-vego', 'Alltid', 'Nachotallrik vegetarisk', 125, ['tortillachips', 'vegobites', 'cheddarsås', 'salsa', 'gräddfil', 'picklad rödlök', 'jalapeño']),
  make('always-nachos-vegan', 'Alltid', 'Nachos vegan', 125, ['tortillachips', 'vegobites', 'vegansk ost', 'sallad', 'picklad rödlök', 'jalapeño', 'salsa', 'vitlökscrème']),
  make('always-lasagne', 'Alltid', 'Lasagne al forno', 125, ['lasagne', 'sallad', 'kålmix', 'rödlök', 'tomat', 'senapsvinägrett', 'Grana Padano', 'vitlökscrème']),
  make('always-charcuterie', 'Alltid', 'Charktallrik', 159, ['urval av charkuterier', 'delikatesser']),

  make('wrap-caesar', 'Wraps', 'Caesar wrap', 128, ['panerad kyckling', 'romansallad', 'caesardressing', 'rödlök', 'lantchips', 'Grana Padano'], { addOns: saladAddOns }),
  make('wrap-crispy', 'Wraps', 'Crispy chicken wrap', 128, ['panerad kyckling', 'sallad', 'rödlök', 'vitlökscrème', 'lantchips', 'het BBQ-sås'], { addOns: saladAddOns }),
  make('wrap-tuna', 'Wraps', 'Tuna & egg wrap', 125, ['tonfiskröra', 'ägg', 'sallad', 'rödlök', 'chips', 'jalapeño']),
  make('wrap-falafel', 'Wraps', 'Falafel & myntayoghurt wrap', 125, ['falafel', 'sallad', 'picklad rödlök', 'lantchips', 'myntayoghurt', 'grönärtshummus']),

  make('toast-skagen', 'Grillade mackor', 'Toast Skagen', 110, ['surdegsbröd', 'skagenröra', 'rödlök', 'citron', 'dill']),
  make('toast-avocado-feta', 'Grillade mackor', 'Avokado & fetaost toast', 105, ['surdegsbröd', 'fetaost', 'avokado', 'chiliflakes', 'citron', 'granatäpple']),
  make('toast-avocado-egg', 'Grillade mackor', 'Avokado & ägg toast', 98, ['surdegsbröd', 'cream cheese', 'avokado', 'chiliflakes', 'citron', 'ägg', 'Grana Padano']),
  make('toast-avocado-burrata', 'Grillade mackor', 'Avokado & burrata toast', 109, ['surdegsbröd', 'avokado', 'burrata', 'chiliflakes', 'citron', 'sesamfrön']),
  make('toast-spicy-tuna', 'Grillade mackor', 'Spicy tuna toast', 115, ['surdegsbröd', 'tonfiskröra', 'pesto', 'avokado', 'chiliflakes', 'persilja', 'rödlök', 'citron', 'jalapeño']),
  make('toast-garlic', 'Grillade mackor', 'Vitlöksbröd', 75, ['surdegsbröd', 'Grana Padano', 'persilja', 'aioli']),
  make('toast-chicken-pesto', 'Grillade mackor', 'Kyckling & pesto schiacciata', 128, ['kyckling', 'cream cheese', 'ost', 'pesto', 'sallad', 'kålmix', 'rödlök', 'tomat', 'senapsvinägrett', 'vitlökscrème']),
  make('toast-ham-cheese', 'Grillade mackor', 'Ost & skinka schiacciata', 125, ['dijonsenap', 'cream cheese', 'ost', 'skinka', 'sallad', 'rödlök', 'tomat', 'senapsvinägrett', 'vitlökscrème']),

  make('vegan-margherita', 'Veganskt', 'Margherita vegan pizza', 130, ['tomatsås', 'vegansk ost', 'mâchesallad'], { addOns: pizzaAddOns, glutenFree: 35 }),
  make('vegan-bbq', 'Veganskt', 'Vegan BBQ pizza', 159, ['BBQ-sås', 'vegansk ost', 'vegobites', 'avokado', 'vitlökscrème', 'ruccola'], { addOns: pizzaAddOns, glutenFree: 35 }),
  make('vegan-nachos', 'Veganskt', 'Nachos vegan', 125, ['tortillachips', 'vegobites', 'vegansk ost', 'sallad', 'picklad rödlök', 'jalapeño', 'salsa', 'vitlökscrème']),
  make('vegan-pasta', 'Veganskt', 'Spicy vegan pasta', 159, ['linguini', 'tomatsås', 'vitlök', 'chiliflakes', 'vegobites', 'persilja'], { glutenFree: 20 }),
  make('vegan-wrap', 'Veganskt', 'Vegan falafel wrap', 125, ['tortillabröd', 'sallad', 'rödlök', 'hummus', 'falafel']),
  make('vegan-salad', 'Veganskt', 'Vego sallad', 125, ['avokado', 'grönärtshummus', 'sesamfrön', 'sallad', 'kålmix', 'bönmix', 'mango', 'tomat', 'senapsvinägrett', 'vegansk vitlökscrème']),

  make('kids-margherita', 'Barnmeny', 'Barn Margherita pizza', 65, ['tomatsås', 'pizzaost']),
  make('kids-vesuvio', 'Barnmeny', 'Barn Vesuvio pizza', 80, ['tomatsås', 'pizzaost', 'skinka']),
  make('kids-capricciosa', 'Barnmeny', 'Barn Capricciosa pizza', 85, ['tomatsås', 'pizzaost', 'skinka', 'svamp']),
  make('kids-nachos', 'Barnmeny', 'Barn nachostallrik', 89, ['tortillachips', 'tacofärs', 'gräddfil', 'cheddarsås', 'sallad']),
  make('kids-alfredo', 'Barnmeny', 'Barn Chicken Alfredo', 89, ['tagliatelle', 'panerad kyckling', 'parmesansås']),
  make('kids-carbonara', 'Barnmeny', 'Barn pasta carbonara', 89, ['linguini', 'pancetta', 'parmesansås']),
  make('kids-bolognese', 'Barnmeny', 'Barn pasta bolognese', 89, ['linguini', 'köttfärssås', 'Grana Padano']),
  make('kids-plain-pasta', 'Barnmeny', 'Barn naturell pasta', 50, ['pasta']),
  make('kids-gf-margherita', 'Barnmeny', 'Glutenfri barn Margherita', 100, ['tomatsås', 'pizzaost']),
  make('kids-gf-vesuvio', 'Barnmeny', 'Glutenfri barn Vesuvio', 115, ['tomatsås', 'pizzaost', 'skinka']),
  make('kids-gf-capricciosa', 'Barnmeny', 'Glutenfri barn Capricciosa', 115, ['tomatsås', 'pizzaost', 'skinka', 'svamp']),

  make('drink-iced-tea-lemon', 'Dryck', 'Iste citron', 40, []),
  make('drink-iced-tea-peach', 'Dryck', 'Iste persika', 40, []),
  make('drink-cola', 'Dryck', 'Coca-Cola', 35, []),
  make('drink-cola-zero', 'Dryck', 'Coca-Cola Zero', 35, []),
  make('drink-fanta-zero', 'Dryck', 'Fanta Zero', 35, []),
  make('drink-sprite-zero', 'Dryck', 'Sprite Zero', 35, []),
  make('drink-trocadero', 'Dryck', 'Trocadero', 30, []),
  make('drink-raspberry-soda', 'Dryck', 'Hallonsoda', 30, []),
  make('drink-loka-natural', 'Dryck', 'Loka naturell', 30, []),
  make('drink-loka-lemon', 'Dryck', 'Loka citron', 30, []),
  make('drink-loka-pear', 'Dryck', 'Loka päron', 30, []),
  make('drink-limonata', 'Dryck', 'Ekologisk läsk Limonata', 45, ['lätt kolsyrad lemonad']),
  make('drink-melagrana', 'Dryck', 'Ekologisk läsk Melagrana', 45, ['granatäpple']),
  make('drink-mandarin', 'Dryck', 'Ekologisk läsk Mandarin', 45, ['mandarin']),
  make('drink-redbull', 'Dryck', 'Red Bull', 40, []),
  make('drink-redbull-raspberry', 'Dryck', 'Red Bull Hallon Sugarfree', 40, []),
  make('drink-redbull-zero', 'Dryck', 'Red Bull Sugarfree', 40, []),
  make('drink-orange', 'Dryck', 'Apelsinjuice', 47, []),
  make('drink-festis-orange', 'Dryck', 'Festis apelsin', 20, ['ekologisk']),
  make('drink-festis-raspberry', 'Dryck', 'Festis hallon', 20, ['ekologisk']),
  make('drink-festis-pear', 'Dryck', 'Festis päron', 20, ['ekologisk']),
  make('drink-thirst-raspberry', 'Dryck', 'Törst Raspberry', 45, ['kolsyrad hallondryck']),
  make('drink-thirst-lemon', 'Dryck', 'Törst Lemon', 45, ['kolsyrad citrondryck']),
  make('drink-thirst-elderflower', 'Dryck', 'Törst Elderflower', 45, ['kolsyrad fläderdryck']),
  make('drink-apple', 'Dryck', 'Kullamust äpple', 35, []),
  make('shake-chocolate', 'Dryck', 'Milkshake choklad', 69, ['grädde']),
  make('shake-strawberry', 'Dryck', 'Milkshake jordgubb', 69, ['grädde']),
  make('shake-caramel', 'Dryck', 'Milkshake salt karamell', 69, ['grädde']),
  make('shake-chai', 'Dryck', 'Milkshake chai', 69, []),
  make('shake-daim', 'Dryck', 'Milkshake Daim', 69, []),

  make('sweet-waffle', 'Sött', 'Sylt & grädde våffla', 85, ['jordgubbssylt', 'grädde']),
  make('sweet-nutella-pizza', 'Sött', 'Nutella pizza', 128, ['Nutella', 'jordgubbar', 'blåbär', 'florsocker', 'vit chokladsås']),
  make('sweet-chocolate-cake', 'Sött', 'Chocolate lovin cake', 70, ['chokladmousse', 'mörk choklad', 'grädde']),
  make('sweet-truffle-cake', 'Sött', 'Chocolate truffle cake', 59, ['choklad', 'grädde']),
  make('sweet-coconut', 'Sött', 'Choklad & kokoskaka', 59, ['choklad', 'kokos', 'grädde']),
  make('sweet-ball-sugar', 'Sött', 'Chokladboll pärlsocker', 35, ['choklad', 'pärlsocker']),
  make('sweet-ball-coconut', 'Sött', 'Chokladboll kokos', 35, ['choklad', 'kokos']),
  make('sweet-cheesecake-raspberry', 'Sött', 'Cheesecake hallon', 69, ['färskost', 'vit choklad', 'hallon']),
  make('sweet-creme-brulee', 'Sött', 'Cheesecake crème brûlée', 69, ['färskost', 'crème brûlée', 'karamell']),
  make('sweet-brownie-cheesecake', 'Sött', 'Caramel brownie bite cheesecake', 69, ['cheesecake', 'karamellsås', 'browniebitar']),
  make('sweet-oreo', 'Sött', 'Oreo cake', 69, ['choklad', 'Oreo', 'vit chokladkräm', 'ljus chokladkräm']),
  make('sweet-cookie-light', 'Sött', 'Cookie vit choklad & macadamia', 36, ['vit choklad', 'macadamianötter']),
  make('sweet-cookie-dark', 'Sött', 'Cookie mörk choklad', 36, ['mörk choklad']),
  make('sweet-peanut', 'Sött', 'Peanut butter stack', 69, ['brownie', 'jordnötssmör', 'choklad', 'karamell']),
  make('sweet-carrot', 'Sött', 'Morotskaka', 69, ['morot', 'valnötter', 'färskost', 'vit choklad']),
  make('sweet-tosca', 'Sött', 'Toscakrona', 38, ['tosca', 'choklad']),
  make('sweet-raw-blueberry', 'Sött', 'Raw bakelse blåbär & vanilj', 47, ['blåbär', 'vanilj', 'vegansk', 'glutenfri']),
  make('sweet-raw-raspberry', 'Sött', 'Raw bakelse hallon & lakrits', 47, ['hallon', 'lakrits', 'vegansk', 'glutenfri']),
  make('sweet-raw-lemon', 'Sött', 'Raw bakelse lemoncurd', 47, ['citron', 'vegansk', 'glutenfri']),
  make('sweet-raspberry-pie', 'Sött', 'Hallonpaj', 57, ['hallon', 'smuldeg', 'vaniljsås']),
];

export type MenuLanguage = 'sv' | 'en';

const categoryEnglish: Record<string, string> = {
  Sallad: 'Salads', Pasta: 'Pasta', 'Flatbread Pizza': 'Flatbread Pizza',
  Alltid: 'Mocca Classics', Wraps: 'Wraps', 'Grillade mackor': 'Grilled Sandwiches',
  Veganskt: 'Vegan', Barnmeny: 'Kids Menu', Dryck: 'Drinks', Sött: 'Desserts',
};

const nameEnglish: Record<string, string> = {
  'salad-chevre': 'Goat Cheese & Walnut Salad', 'salad-avocado': 'Avocado & Hummus Salad',
  'salad-caesar-chicken': 'Chicken Caesar Salad', 'salad-caesar-shrimp': 'Shrimp Caesar Salad',
  'salad-chicken-feta': 'Chicken & Feta Salad', 'salad-halloumi': 'Halloumi & Avocado Salad',
  'salad-falafel': 'Falafel & Hummus Salad', 'salad-shrimp-avocado': 'Shrimp & Avocado Salad',
  'pasta-chicken-pesto': 'Chicken Pesto Pasta', 'pasta-beef': 'Beef Tenderloin Tagliatelle',
  'pizza-chevre': 'Goat Cheese Flatbread Pizza', 'pizza-pulled-beef': 'Pulled Beef Flatbread Pizza',
  'pizza-oxen': 'Beef Tenderloin Flatbread Pizza', 'pizza-shrimp': 'Shrimp Flatbread Pizza',
  'always-mocca': 'Mocca Plate', 'always-bulgur': 'Grilled Chicken with Bulgur',
  'always-nachos-beef': 'Beef Nacho Plate', 'always-nachos-vego': 'Vegetarian Nacho Plate',
  'always-lasagne': 'Lasagne al Forno', 'always-charcuterie': 'Charcuterie Board',
  'toast-garlic': 'Garlic Bread', 'toast-chicken-pesto': 'Chicken & Pesto Schiacciata',
  'toast-ham-cheese': 'Ham & Cheese Schiacciata', 'vegan-salad': 'Vegan Salad',
  'kids-margherita': 'Kids Margherita Pizza', 'kids-vesuvio': 'Kids Vesuvio Pizza',
  'kids-capricciosa': 'Kids Capricciosa Pizza', 'kids-nachos': 'Kids Nacho Plate',
  'kids-carbonara': 'Kids Carbonara Pasta', 'kids-bolognese': 'Kids Bolognese Pasta',
  'kids-plain-pasta': 'Kids Plain Pasta', 'kids-gf-margherita': 'Gluten-Free Kids Margherita',
  'kids-gf-vesuvio': 'Gluten-Free Kids Vesuvio', 'kids-gf-capricciosa': 'Gluten-Free Kids Capricciosa',
  'drink-iced-tea-lemon': 'Lemon Iced Tea', 'drink-iced-tea-peach': 'Peach Iced Tea',
  'drink-raspberry-soda': 'Raspberry Soda', 'drink-loka-natural': 'Loka Still Water',
  'drink-loka-lemon': 'Loka Lemon', 'drink-loka-pear': 'Loka Pear',
  'drink-orange': 'Orange Juice', 'drink-apple': 'Kullamust Apple',
  'pasta-pesto': 'Creamy Pesto Tortiglioni', 'pasta-monthly': 'Spicy Scampi Pasta',
  'pasta-salsiccia': 'Salsiccia Truffle Tagliatelle', 'pasta-carbonara': 'Linguine Carbonara',
  'pasta-alfredo': 'Chicken Alfredo Tagliatelle', 'pasta-scampi': 'Scampi Lemon Linguine',
  'pasta-burrata': 'Burrata Linguine', 'pasta-vodka': 'Vodka Tortiglioni',
  'pizza-margherita': 'Margherita Flatbread Pizza', 'pizza-monthly': 'Pancetta & Truffle Flatbread',
  'pizza-capricciosa': 'Capricciosa Flatbread Pizza', 'pizza-tonno': 'Spicy Tuna Flatbread Pizza',
  'pizza-funghi': 'Mushroom & Truffle Flatbread Pizza', 'pizza-dolce-brie': 'Sweet Brie Flatbread Pizza',
  'pizza-honey-salami': 'Honey Salami Flatbread Pizza', 'pizza-calzone': 'Deluxe Calzone',
  'pizza-diavola': 'Diavola Flatbread Pizza', 'pizza-salsiccia': 'Salsiccia Bianco Flatbread Pizza',
  'pizza-bbq-chicken': 'BBQ Chicken Flatbread Pizza', 'pizza-calabria': 'Spicy Calabria Flatbread Pizza',
  'pizza-prosciutto': 'Prosciutto Flatbread Pizza', 'pizza-scampi': 'Scampi Bianco Flatbread Pizza',
  'wrap-caesar': 'Chicken Caesar Wrap', 'wrap-crispy': 'Crispy Chicken Wrap',
  'wrap-tuna': 'Tuna & Egg Wrap', 'wrap-falafel': 'Falafel & Mint Yoghurt Wrap',
  'toast-skagen': 'Skagen Shrimp Toast', 'toast-avocado-feta': 'Avocado & Feta Toast',
  'toast-avocado-egg': 'Avocado & Egg Toast', 'toast-avocado-burrata': 'Avocado & Burrata Toast',
  'toast-spicy-tuna': 'Spicy Tuna Toast', 'vegan-margherita': 'Vegan Margherita Pizza',
  'vegan-nachos': 'Vegan Nacho Plate', 'vegan-pasta': 'Spicy Vegan Pasta',
  'vegan-wrap': 'Vegan Falafel Wrap', 'always-nachos-vegan': 'Vegan Nacho Plate',
  'kids-alfredo': 'Kids Chicken Alfredo',
  'drink-limonata': 'Organic Limonata Soda', 'drink-melagrana': 'Organic Pomegranate Soda',
  'drink-mandarin': 'Organic Mandarin Soda', 'drink-redbull-raspberry': 'Red Bull Raspberry Sugarfree',
  'drink-festis-orange': 'Festis Orange',
  'drink-festis-raspberry': 'Festis Raspberry', 'drink-festis-pear': 'Festis Pear',
  'drink-thirst-raspberry': 'Törst Raspberry', 'drink-thirst-lemon': 'Törst Lemon',
  'drink-thirst-elderflower': 'Törst Elderflower', 'shake-chai': 'Chai Milkshake',
  'shake-daim': 'Daim Milkshake', 'sweet-nutella-pizza': 'Nutella Pizza',
  'sweet-chocolate-cake': 'Chocolate Lovin’ Cake', 'sweet-creme-brulee': 'Crème Brûlée Cheesecake',
  'sweet-brownie-cheesecake': 'Caramel Brownie Cheesecake', 'sweet-oreo': 'Oreo Cake',
  'sweet-cookie-light': 'White Chocolate & Macadamia Cookie', 'sweet-cookie-dark': 'Dark Chocolate Cookie',
  'sweet-raw-blueberry': 'Raw Blueberry & Vanilla Cake', 'sweet-raw-raspberry': 'Raw Raspberry & Liquorice Cake',
  'sweet-raw-lemon': 'Raw Lemon Curd Cake',
  'shake-chocolate': 'Chocolate Milkshake', 'shake-strawberry': 'Strawberry Milkshake',
  'shake-caramel': 'Salted Caramel Milkshake', 'sweet-waffle': 'Waffle with Jam & Cream',
  'sweet-truffle-cake': 'Chocolate Truffle Cake', 'sweet-coconut': 'Chocolate & Coconut Cake',
  'sweet-ball-sugar': 'Chocolate Ball with Pearl Sugar', 'sweet-ball-coconut': 'Coconut Chocolate Ball',
  'sweet-cheesecake-raspberry': 'Raspberry Cheesecake', 'sweet-carrot': 'Carrot Cake',
  'sweet-tosca': 'Tosca Crown', 'sweet-raspberry-pie': 'Raspberry Crumble Pie',
};

const ingredientEnglish: Record<string, string> = {
  'chèvre': 'goat cheese', 'kålmix': 'cabbage mix', 'sallad': 'lettuce', 'tomat': 'tomato',
  'rödlök': 'red onion', 'picklad rödlök': 'pickled red onion', 'mango': 'mango',
  'granatäpple': 'pomegranate', 'bönmix': 'bean mix', 'honungsrostade valnötter': 'honey-roasted walnuts',
  'senapsvinägrett': 'mustard vinaigrette', 'gulbetor': 'yellow beets', 'mâchesallad': 'mâche',
  'balsamico': 'balsamic glaze', 'avokado': 'avocado', 'grönärtshummus': 'green pea hummus',
  'sesamfrön': 'sesame seeds', 'vitlökscrème': 'garlic crème', 'kyckling': 'chicken',
  'romansallad': 'romaine lettuce', 'caesardressing': 'Caesar dressing', 'krutonger': 'croutons',
  'räkor': 'shrimp', 'ägg': 'egg', 'fetaost': 'feta cheese', 'cashewnötter': 'cashews',
  'halloumi': 'halloumi', 'myntayoghurt': 'mint yoghurt', 'falafel': 'falafel',
  'pesto': 'pesto', 'svamp': 'mushrooms', 'chiliflakes': 'chilli flakes', 'färsk vitlök': 'fresh garlic',
  'pinjenötter': 'pine nuts', 'persilja': 'parsley', 'parmesansås': 'Parmesan sauce',
  'tryffelsås': 'truffle sauce', 'vitlök': 'garlic', 'äggula': 'egg yolk',
  'panerad kyckling': 'breaded chicken', 'oxfilé': 'beef tenderloin', 'vannameiräkor': 'Vannamei shrimp',
  'tomatsås': 'tomato sauce', 'pizzaost': 'pizza cheese', 'ruccola': 'rocket',
  'prosciutto cotto': 'cooked ham', 'tonfisk': 'tuna', 'aioli': 'aioli', 'tryffelcrème': 'truffle crème',
  'brieost': 'Brie cheese', 'fikonmarmelad': 'fig jam', 'päronmarmelad': 'pear jam',
  'honung': 'honey', 'körsbärstomat': 'cherry tomatoes', 'bbq-sås': 'BBQ sauce',
  'jalapeño': 'jalapeño', 'chiliaioli': 'chilli aioli', 'pulled beef': 'pulled beef',
  'citron': 'lemon', 'bulgur': 'bulgur', 'keso': 'cottage cheese', 'tacofärs': 'seasoned minced beef',
  'tortillachips': 'tortilla chips', 'cheddarsås': 'cheddar sauce', 'gräddfil': 'sour cream',
  'lantchips': 'crisps', 'surdegsbröd': 'sourdough bread', 'skagenröra': 'Skagen shrimp salad',
  'dill': 'dill', 'cream cheese': 'cream cheese', 'vegansk ost': 'vegan cheese',
  'jordgubbssylt': 'strawberry jam', 'grädde': 'cream', 'jordgubbar': 'strawberries',
  'blåbär': 'blueberries', 'florsocker': 'icing sugar', 'hallon': 'raspberries',
  'smuldeg': 'crumble', 'vaniljsås': 'vanilla custard',
  'picklad lök': 'pickled onion', 'baconflakes': 'bacon flakes', 'krispig grönkål': 'crispy kale',
  'havssalt': 'sea salt', 'tryffelolja': 'truffle oil', 'balsamicoglaze': 'balsamic glaze',
  'parmesan- och citronsås': 'Parmesan and lemon sauce', 'vodkasås': 'vodka sauce',
  'scampi': 'scampi', 'sambal': 'sambal', 'tortiglioni': 'tortiglioni', 'linguini': 'linguine',
  'pancetta': 'pancetta', 'salsiccia': 'salsiccia', 'nduja': 'nduja',
  'vegobites': 'vegan bites', 'salsa': 'salsa', 'het bbq-sås': 'spicy BBQ sauce',
  'tonfiskröra': 'tuna salad', 'chips': 'crisps', 'ost': 'cheese', 'skinka': 'ham',
  'dijonsenap': 'Dijon mustard', 'tortillabröd': 'tortilla', 'hummus': 'hummus',
  'vegansk vitlökscrème': 'vegan garlic crème', 'tagliatelle': 'tagliatelle',
  'lätt kolsyrad lemonad': 'lightly sparkling lemonade', 'mandarin': 'mandarin',
  'ekologisk': 'organic', 'kolsyrad hallondryck': 'sparkling raspberry drink',
  'kolsyrad citrondryck': 'sparkling lemon drink', 'kolsyrad fläderdryck': 'sparkling elderflower drink',
  'choklad': 'chocolate', 'mörk choklad': 'dark chocolate', 'vit choklad': 'white chocolate',
  'vit chokladsås': 'white chocolate sauce', 'chokladmousse': 'chocolate mousse',
  'kokos': 'coconut', 'pärlsocker': 'pearl sugar', 'färskost': 'cream cheese',
  'karamell': 'caramel', 'karamellsås': 'caramel sauce', 'browniebitar': 'brownie pieces',
  'vit chokladkräm': 'white chocolate cream', 'ljus chokladkräm': 'milk chocolate cream',
  'macadamianötter': 'macadamia nuts', 'jordnötssmör': 'peanut butter', 'morot': 'carrot',
  'valnötter': 'walnuts', 'vanilj': 'vanilla', 'vegansk': 'vegan', 'glutenfri': 'gluten-free',
  'lakrits': 'liquorice',
};

const addOnEnglish: Record<string, string> = {
  Ost: 'Cheese', Kyckling: 'Chicken', 'Mild salami': 'Mild salami', Svamp: 'Mushrooms',
  'Vegansk ost': 'Vegan cheese', Ruccola: 'Rocket', Oxfilé: 'Beef tenderloin',
  'Extra pasta': 'Extra pasta', 'Färsk vitlök': 'Fresh garlic', Pinjenötter: 'Pine nuts',
  Avokado: 'Avocado', Halloumi: 'Halloumi', Falafel: 'Falafel', Räkor: 'Shrimp', Fetaost: 'Feta cheese',
};

export const menuText = {
  sv: { language: 'Språk', menu: 'Meny', questions: 'Frågor om allergener eller ingredienser? Kontakta oss på info@nightvibe.se.', ingredients: 'Ingredienser', remove: 'Avmarkera det du vill ta bort', extras: 'Tillval', chooseExtra: 'Välj extra', glutenFree: 'Glutenfri', lessCheese: 'Mindre ost på pizzan', allergens: 'Allergener', allergyHelp: 'Kontakta personalen vid allergi', addCart: 'Lägg i varukorg' },
  en: { language: 'Language', menu: 'Menu', questions: 'Questions about allergens or ingredients? Contact us at info@nightvibe.se.', ingredients: 'Ingredients', remove: 'Uncheck anything you would like removed', extras: 'Extras', chooseExtra: 'Choose additions', glutenFree: 'Gluten-free', lessCheese: 'Less cheese on the pizza', allergens: 'Allergens', allergyHelp: 'Please ask our staff about allergies', addCart: 'Add to cart' },
};

export const categoryLabel = (category: string, language: MenuLanguage) => language === 'en' ? categoryEnglish[category] || category : category;
export const itemName = (item: MenuItem, language: MenuLanguage) => language === 'en' ? nameEnglish[item.id] || item.name : item.name;
export const ingredientLabel = (ingredient: string, language: MenuLanguage) => language === 'en' ? ingredientEnglish[ingredient.toLowerCase()] || ingredient : ingredient;
export const itemDescription = (item: MenuItem, language: MenuLanguage) => item.ingredients.map((ingredient) => ingredientLabel(ingredient, language)).join(', ');
export const addOnLabel = (name: string, language: MenuLanguage) => language === 'en' ? addOnEnglish[name] || name : name;
