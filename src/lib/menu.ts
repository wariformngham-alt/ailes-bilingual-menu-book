export type Dish = { id: string; category: string; ar: string; fr: string; description: string; descriptionFr: string; price: number; image?: string };
const assets = import.meta.glob<{ url: string }>("../assets/*.asset.json", { eager: true, import: "default" });
export const assetUrl = (name: string) => assets[`../assets/${name}.asset.json`]?.url ?? "";
export const categories = [
  { id: "all", ar: "كل المنيو", fr: "Tout le menu" },
  { id: "wings", ar: "الأجنحة والوجبات", fr: "Ailes & formules" },
  { id: "plates", ar: "الأطباق الرئيسية", fr: "Les plats" },
  { id: "sandwiches", ar: "السندويتشات", fr: "Les sandwichs" },
  { id: "traditional", ar: "الأطباق التقليدية", fr: "Plats traditionnels" },
  { id: "salads", ar: "المقبلات", fr: "Les entrées" },
  { id: "drinks", ar: "المشروبات", fr: "Les boissons" },
  { id: "extras", ar: "الإضافات", fr: "Les suppléments" },
];
const rows: [string, string, string, string, string, string, number][] = [
["brochettes","wings","٣ أسياخ أجنحة","3 brochettes d’ailes","٣ أسياخ أجنحة دجاج مشوية ومتّبلة بالبهارات","Ailes de poulet grillées et marinées aux épices",300],
["box-ailes","wings","علبة أجنحة TS","Box ailes TS","أجنحة دجاج مقرمشة ومتّبلة مع بطاطا مقلية وصلصة","Ailes croustillantes, frites et sauce",550],
["formule","wings","عرض وجبة كاملة","Formule complète","٣ أسياخ أجنحة، علبتا بطاطا مقلية، سلطة من اختيارك ومشروب كبير","3 brochettes, 2 barquettes de frites, salade au choix et grande boisson",450],
["poulet-marine","plates","طبق دجاج متبّل","Plat poulet mariné","قطع دجاج متبّلة ومشوية مع أرز، بطاطا مقلية وسلطة","Poulet mariné grillé, riz, frites et salade",600],
["poulet-mexicain","plates","طبق دجاج مكسيكي","Plat poulet mexicain","دجاج متبّل على الطريقة المكسيكية مع فلفل ملوّن، أرز وبطاطا","Poulet mexicain épicé aux poivrons, riz et frites",700],
["viande-hachee","plates","طبق لحم مفروم","Plat viande hachée","لحم مفروم متبّل مع أرز، بطاطا مقلية وسلطة","Viande hachée assaisonnée, riz, frites et salade",700],
["plat-special","plates","طبق خاص","Plat spécial","طبق خاص من الشيف مع قطع دجاج، بطاطا مقلية وسلطة","Spécial du chef : poulet savoureux, frites et salade",500],
["special-sandwich","sandwiches","سندويتش سبيسيال","Sandwich spécial","سندويتش غني بالدجاج، الجبن والصلصة الخاصة","Poulet, fromage et sauce spéciale",250],
["chicken-sandwich","sandwiches","سندويتش دجاج","Sandwich poulet","قطع دجاج متبّلة مع سلطة، طماطم وصلصة","Morceaux de poulet, crudités et sauce",300],
["marinated-sandwich","sandwiches","سندويتش متبّل","Sandwich mariné","دجاج متبّل بخلطة خاصة مع بطاطس وصلصة","Poulet mariné aux épices, frites et sauce",400],
["crispy-sandwich","sandwiches","سندويتش دجاج كريسبي","Sandwich poulet crispy","دجاج مقرمش ذهبي مع جبن، سلطة وصلصة خاصة","Poulet croustillant pané, fromage, salade et sauce",450],
["harira","traditional","حريرة","Harira","شوربة تقليدية جزائرية غنية","Soupe traditionnelle algérienne",250],
["loubia","traditional","لوبيا","Loubia","فاصوليا بيضاء مطهوة بالصلصة","Haricots blancs mijotés en sauce",250],
["lentilles","traditional","عدس","Lentilles","عدس مطهو على الطريقة التقليدية","Lentilles mijotées maison",250],
["mtewem","traditional","مثوّم","Mtewem","كرات لحم مفروم بصلصة الثوم والحمص","Boulettes de viande à l’ail et pois chiches",800],
["bourek","traditional","بوراك","Bourek","بوراك مقرمش محشو باللحم أو الدجاج والجبن","Bourek croustillant à la viande ou au poulet et fromage",200],
["salade-simple","salads","سلطة بسيطة","Salade simple","سلطة خضراء منعشة مع طماطم، خيار وزيتون","Salade verte fraîche, tomates, concombre et olives",250],
["salade-macedoine","salads","سلطة ماسيدوان","Salade macédoine","خضار مشكّلة مقطعة مع المايونيز والبيض","Légumes variés en dés, thon, mayonnaise et œuf",400],
["salade-pates","salads","سلطة معكرونة","Salade de pâtes","معكرونة شهية مع التونة، الذرة والمايونيز","Pâtes au thon, maïs, herbes et mayonnaise",200],
["salade-riz","salads","سلطة أرز","Salade de riz","سلطة أرز مع الخضار، التونة والمايونيز","Riz garni au thon, petits légumes et mayonnaise",200],
["canette","drinks","علبة مشروب غازي","Canette","","",150],
["bouteille-pm","drinks","قارورة صغيرة","Bouteille P.M","","",100],
["bouteille-gm","drinks","قارورة كبيرة","Bouteille G.M","","",150],
["eau-pm","drinks","ماء صغير","Eau P.M","","",40],
["eau-gm","drinks","ماء كبير","Eau G.M","","",60],
["jus-pm","drinks","عصير صغير","Jus P.M","","",70],
["frites-pm","extras","صحن بطاطا صغير","Assiette de frites P.M","","",200],
["frites-gm","extras","صحن بطاطا كبير","Assiette de frites G.M","","",350],
["camembert","extras","كامومبير","Camembert","","",100],
["gouda","extras","غودا","Gouda","","",100],
["gruyere","extras","غرويير","Gruyère","","",100],
];
export const dishes: Dish[] = rows.map(([id,category,ar,fr,description,descriptionFr,price]) => ({ id, category, ar, fr, description, descriptionFr, price, ...(assetUrl(`${id}.webp`) ? { image: assetUrl(`${id}.webp`) } : {}) }));
const normalize = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064B-\u065F]/g, "").replace(/[أإآ]/g, "ا");
export function filterDishes(category: string, query: string) { return dishes.filter(d => (category === "all" || d.category === category) && normalize(`${d.ar} ${d.fr} ${d.description} ${d.descriptionFr}`).includes(normalize(query.trim()))); }
export const whatsappUrl = (text: string) => `https://wa.me/213798969185?text=${encodeURIComponent(text)}`;
export const bookPages = Array.from({ length: 7 }, (_, i) => assetUrl(`book-${i}.jpg`));
