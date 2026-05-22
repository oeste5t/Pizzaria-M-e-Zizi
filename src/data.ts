import { Pizza } from './types';

// Let's define the comprehensive pizza menu matching physical menu + flyer promos
export const PIZZAS: Pizza[] = [
  // --- FLYER PROMOTIONS (10 Sabores por R$ 29,99) ---
  {
    id: 'f1',
    name: '01 - Frango Catupiry (Promo)',
    description: 'Frango desfiado temperado com cobertura cremosa de catupiry artesanal.',
    category: 'classica',
    price: 29.99,
    ingredients: 'frango desfiado, catupiry, molho de tomate, mussarela e orégano',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60',
    popular: true
  },
  {
    id: 'f2',
    name: '02 - Calabresa Acebolada (Promo)',
    description: 'Fatias de calabresa defumada selecionada e cebolas frescas fatiadas.',
    category: 'classica',
    price: 29.99,
    ingredients: 'calabresa defumada, cebola, molho de tomate, mussarela e orégano',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60',
    popular: true
  },
  {
    id: 'f3',
    name: '03 - Calabresa com Mussarela (Promo)',
    description: 'O sabor da calabresa defumada com uma farta camada de mussarela derretida.',
    category: 'classica',
    price: 29.99,
    ingredients: 'calabresa defumada, molho de tomate, mussarela premium e orégano',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=60',
    popular: true
  },
  {
    id: 'f4',
    name: '04 - Calabresa com Catupiry (Promo)',
    description: 'A combinação irresistível de calabresa defumada com catupiry cremoso.',
    category: 'classica',
    price: 29.99,
    ingredients: 'calabresa defumada, catupiry, molho de tomate, mussarela e orégano',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60',
    popular: true
  },
  {
    id: 'f5',
    name: '05 - Chocolate (Promo)',
    description: 'Maravilhosa pizza doce com cobertura de chocolate ao leite cremoso.',
    category: 'outras',
    price: 29.99,
    ingredients: 'chocolate ao leite de excelente qualidade, granulado e creme de leite',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60',
    popular: true
  },
  {
    id: 'f6',
    name: '06 - Napolitana (Promo)',
    description: 'Tradicional napolitana com rodelas de tomate fresco e queijo parmesão ralado.',
    category: 'classica',
    price: 29.99,
    ingredients: 'mussarela, rodelas de tomate, parmesão ralado, molho de tomate e orégano',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&auto=format&fit=crop&q=60',
    popular: true
  },
  {
    id: 'f7',
    name: '07 - Presunto com Mussarela (Promo)',
    description: 'Presunto cozido fatiado fininho e coberto com queijo mussarela borbulhante.',
    category: 'classica',
    price: 29.99,
    ingredients: 'presunto cozido, mussarela, molho de tomate fresco e orégano',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60',
    popular: true
  },
  {
    id: 'f8',
    name: '08 - 2 Queijos (Promo)',
    description: 'Mussarela premium combinada com o autêntico catupiry cremoso catarinense.',
    category: 'classica',
    price: 29.99,
    ingredients: 'queijo mussarela, catupiry cremoso, molho de tomate e orégano',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60',
    popular: true
  },
  {
    id: 'f9',
    name: '09 - Milho com Catupiry (Promo)',
    description: 'A doçura do milho verde cozido com a cremosidade do legítimo catupiry.',
    category: 'classica',
    price: 29.99,
    ingredients: 'milho selecionado, catupiry, mussarela, molho de tomate e orégano',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=500&auto=format&fit=crop&q=60',
    popular: true
  },
  {
    id: 'f10',
    name: '10 - Milho com Mussarela (Promo)',
    description: 'Sabor suave de milho verde cozido no vapor envolto em queijo mussarela.',
    category: 'classica',
    price: 29.99,
    ingredients: 'milho verde, mussarela premium, molho de tomate e orégano',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60',
    popular: true
  },

  // --- TRADICIONAIS (01 a 23) ---
  {
    id: '01',
    name: '01 - Abobrinha',
    description: 'Abobrinha italiana fatiada e grelhada com bacon crocante e mussarela.',
    category: 'classica',
    price: 49.99,
    ingredients: 'abobrinha refogada, mussarela e bacon',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '02',
    name: '02 - Alho',
    description: 'Alho frito crocante sobre base de mussarela premium.',
    category: 'classica',
    price: 49.99,
    ingredients: 'alho e mussarela',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '03',
    name: '03 - Atum',
    description: 'Atum sólido temperado em óleo comestível sobre cebolas fatiadas.',
    category: 'classica',
    price: 59.99,
    ingredients: 'atum sólido e cebola',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '04',
    name: '04 - Atum e Mussarela',
    description: 'Mistura do atum premium coberto com queijo mussarela gratinado.',
    category: 'classica',
    price: 59.99,
    ingredients: 'atum e mussarela',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '05',
    name: '05 - Atum e Catupiry',
    description: 'Atum fino e cremoso catupiry espalhados harmoniosamente.',
    category: 'classica',
    price: 59.99,
    ingredients: 'atum e catupiry',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '06',
    name: '06 - Atum à Moda 1',
    description: 'Super completa de atum com ovos, cebola, bacon e queijo na medida certa.',
    category: 'classica',
    price: 64.99,
    ingredients: 'atum, ovos, cebola, mussarela e bacon',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '07',
    name: '07 - Bacon 1',
    description: 'Tiras fartas de bacon assadas ao forno com queijo mussarela.',
    category: 'classica',
    price: 59.99,
    ingredients: 'bacon e mussarela',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '08',
    name: '08 - Bacon 2',
    description: 'O sabor inconfundível do bacon aliado à cremosidade do catupiry.',
    category: 'classica',
    price: 59.99,
    ingredients: 'bacon e catupiry',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '09',
    name: '09 - Baiana',
    description: 'Picância clássica com calabresa moída bem temperada, ovos fatiados e cebola.',
    category: 'classica',
    price: 49.99,
    ingredients: 'calabresa moída, ovos, cebola e pimenta malagueta',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '10',
    name: '10 - Baiana 2',
    description: 'Variação clássica da pizza baiana picante com ingredientes selecionados.',
    category: 'classica',
    price: 49.99,
    ingredients: 'calabresa moída, ovos, cebola e pimenta',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '11',
    name: '11 - Bauru',
    description: 'Saboroso lanche bauru transformado em pizza com presunto, queijo e tomate.',
    category: 'classica',
    price: 49.99,
    ingredients: 'presunto, mussarela e tomate',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '12',
    name: '12 - Brócolis 1',
    description: 'Brócolis frescos refogados no alho acompanhados de queijo mussarela.',
    category: 'classica',
    price: 49.99,
    ingredients: 'brócolis ao alho e mussarela',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '13',
    name: '13 - Brócolis 2',
    description: 'Pedacinhos crocantes de bacon combinando com brócolis ao alho.',
    category: 'classica',
    price: 49.99,
    ingredients: 'brócolis ao alho e bacon',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '14',
    name: '14 - Brócolis 3',
    description: 'Opção excelente com brócolis finos, bacon dourado e catupiry cremoso.',
    category: 'classica',
    price: 49.99,
    ingredients: 'brócolis ao alho, bacon e catupiry',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '15',
    name: '15 - Calabresa',
    description: 'Clássica indispensável com rodelas de calabresa defumada e cebola.',
    category: 'classica',
    price: 49.99,
    ingredients: 'calabresa, cebola',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '16',
    name: '16 - Catupiry',
    description: 'Para os amantes de queijo cremoso, catupiry puro gratinado na massa.',
    category: 'classica',
    price: 49.99,
    ingredients: 'catupiry e molho de tomate',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '17',
    name: '17 - Champignon',
    description: 'Fatias finas de cogumelo champignon francês com bacon e mussarela.',
    category: 'classica',
    price: 59.99,
    ingredients: 'champignon, bacon e mussarela',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '18',
    name: '18 - Dois Queijos',
    description: 'Mussarela premium esticando com cheddar americano fundido.',
    category: 'classica',
    price: 49.99,
    ingredients: 'mussarela e cheddar',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '19',
    name: '19 - Escarola 1',
    description: 'Escarola fresca refogada em tempero especial da casa com queijo.',
    category: 'classica',
    price: 49.99,
    ingredients: 'escarola e mussarela',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '20',
    name: '20 - Escarola 2',
    description: 'Sabor rústico de escarola misturada com bacon grelhado e mussarela.',
    category: 'classica',
    price: 49.99,
    ingredients: 'escarola, bacon e mussarela',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '21',
    name: '21 - Fiorentina',
    description: 'Deliciosa combinação de palmito macio, cogumelo Paris e queijo.',
    category: 'classica',
    price: 59.99,
    ingredients: 'palmito, champignon e mussarela',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '22',
    name: '22 - Francesa',
    description: 'Receita equilibrada de presunto fatiado, ovos cozidos, cebola e ervilhas.',
    category: 'classica',
    price: 49.99,
    ingredients: 'presunto, ovos, cebola e ervilha',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '23',
    name: '23 - Frango c/ Catupiry',
    description: 'Frango desfiado suculento finalizado com o requintado catupiry da casa.',
    category: 'classica',
    price: 59.99,
    ingredients: 'frango desfiado e catupiry',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60'
  },

  // --- ESPECIAIS (24 a 45) ---
  {
    id: '24',
    name: '24 - Frango c/ Cheddar',
    description: 'Suculento frango desfiado com uma belíssima cobertura de cheddar cremoso.',
    category: 'outras',
    price: 59.99,
    ingredients: 'frango desfiado e cheddar',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '25',
    name: '25 - Frango c/ Champignon',
    description: 'O encontro do peito de frango selecionado e cogumelos fatiados grelhados.',
    category: 'outras',
    price: 59.99,
    ingredients: 'frango, champignon e mussarela',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '26',
    name: '26 - Frango c/ Mussarela 1',
    description: 'Frango desfiado temperado coberto com uma camada farta de mussarela.',
    category: 'outras',
    price: 59.99,
    ingredients: 'frango desfiado de alta qualidade e queijo mussarela premium',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '27',
    name: '27 - Frango c/ Mussarela 2',
    description: 'Variação ideal da pizza de frango com queijo mussarela gratinado especial.',
    category: 'outras',
    price: 59.99,
    ingredients: 'frango desfiado de alta qualidade e queijo mussarela premium diferenciado',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '28',
    name: '28 - Frango 3',
    description: 'Frango recheado, catupiry autêntico e cubinhos crocantes de bacon.',
    category: 'outras',
    price: 59.99,
    ingredients: 'frango, catupiry e bacon',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '29',
    name: '29 - Frango 4',
    description: 'Clássico com azeitonas pretas ou verdes aromatizando o recheio de frango e catupiry.',
    category: 'outras',
    price: 59.99,
    ingredients: 'frango, catupiry e azeitona',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '30',
    name: '30 - Frango Especial',
    description: 'Uma explosão de sabor com tempero artesanal de frango e múltiplos queijos da casa.',
    category: 'outras',
    price: 61.99,
    ingredients: 'frango especial temperado ao molho chef',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '31',
    name: '31 - La Postrina',
    description: 'Sabor autêntico com combinação secreta que conquista paladares de João Pessoa.',
    category: 'outras',
    price: 59.99,
    ingredients: 'ingredientes exclusivos da receita La Postrina premium',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '32',
    name: '32 - Gorgonzola',
    description: 'Queijo gorgonzola com sabor forte e marcante derretido sobre fina camada de mussarela.',
    category: 'outras',
    price: 59.99,
    ingredients: 'queijo gorgonzola selecionado e mussarela',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '33',
    name: '33 - Peito de Peru 1',
    description: 'Peito de peru defumado e picado light com generosa camada de mussarela.',
    category: 'outras',
    price: 59.99,
    ingredients: 'peito de peru e creme de queijo',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '34',
    name: '34 - Peito de Peru 2',
    description: 'Delicia de peito de peru defumado acompanhado do requintado queijo catupiry.',
    category: 'outras',
    price: 64.99,
    ingredients: 'peito de peru especial com catupiry importado',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '35',
    name: '35 - Lombo 1',
    description: 'Lombo canadense em fatias tenras sobre molho de tomate natural e queijo.',
    category: 'outras',
    price: 59.99,
    ingredients: 'lombo fatiado e queijo',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '36',
    name: '36 - Lombo 2',
    description: 'Fatias selecionadas de lombinho canadense grelhado e catupiry.',
    category: 'outras',
    price: 59.99,
    ingredients: 'lombo canadense e requeijão tipo catupiry',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '37',
    name: '37 - Lombo 3',
    description: 'Mistura deliciosa de lombo defumado canadense com rodelas de cebola roxa e queijo.',
    category: 'outras',
    price: 59.99,
    ingredients: 'lombo canadense com cebola selecionada',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '38',
    name: '38 - Lombo 4',
    description: 'Super saboroso lombo canadense cozido com queijo de primeira linha.',
    category: 'outras',
    price: 59.99,
    ingredients: 'lombo premium nacional e queijo selecionado',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '39',
    name: '39 - Lombo Granitano',
    description: 'Lombo canadense finalizado com parmesão e especiarias finas da cozinha Mãe Zizi.',
    category: 'outras',
    price: 59.99,
    ingredients: 'lombo canadense, parmesão e ervas finas',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '40',
    name: '40 - Marguerita',
    description: 'Fatias de tomate fresco, queijo mussarela, manjericão fresco e parmesão.',
    category: 'outras',
    price: 49.99,
    ingredients: 'tomate fresco, manjericão, queijo e azeitona preta',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '41',
    name: '41 - Milho 1',
    description: 'Milho doce macio envolto por queijo clássico derretido.',
    category: 'outras',
    price: 49.99,
    ingredients: 'milho doce selecionado e mussarela',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '42',
    name: '42 - Milho 2',
    description: 'Cremoso prato de milho verde com o consagrado catupiry.',
    category: 'outras',
    price: 49.99,
    ingredients: 'milho selecionado com catupiry cremoso',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '43',
    name: '43 - Moda da Casa',
    description: 'Ingredientes nobres reúnem o melhor sabor caseiro num disco perfeito.',
    category: 'outras',
    price: 49.99,
    ingredients: 'presunto, calabresa moída, cebola, catupiry e bacon',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '44',
    name: '44 - Mussarela',
    description: 'A clássica campeã de vendas com o verdadeiro queijo mussarela artesanal.',
    category: 'outras',
    price: 49.99,
    ingredients: 'queijo mussarela duplo, molho e orégano fresco',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '45',
    name: '45 - Namorados',
    description: 'Uma combinação apaixonante de palmito carinhosamente temperado, mussarela e bacon.',
    category: 'outras',
    price: 59.99,
    ingredients: 'palmito, bacon, ovos, catupiry e queijo',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },

  // --- PREMIUM / DIFERENCIADAS (46 a 63) ---
  {
    id: '46',
    name: '46 - Napolitana',
    description: 'Generosa cobertura de parmesão ralado sobre rodelas de tomate e mussarela.',
    category: 'outras', // mapped as premium/outras
    price: 49.99,
    ingredients: 'mussarela, rodelas de tomate, parmesão ralado, molho de tomate e orégano',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '47',
    name: '47 - 2 Queijos',
    description: 'Deliciosa mistura esticada de mussarela e requeijão catupiry tradicional.',
    category: 'outras',
    price: 49.99,
    ingredients: 'mussarela premium e catupiry',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '48',
    name: '48 - 3 Queijos',
    description: 'A união formidável da mussarela, do catupiry e do provolone defumado.',
    category: 'outras',
    price: 59.99,
    ingredients: 'mussarela, catupiry e provolone',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '49',
    name: '49 - 4 Queijos',
    description: 'Quatro sabores nobres derretendo juntos: mussarela, catupiry, provolone e gorgonzola.',
    category: 'outras',
    price: 59.99,
    ingredients: 'mussarela, catupiry, provolone e gorgonzola',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '50',
    name: '50 - 5 Queijos',
    description: 'A perfeição de cinco queijos somando com o delicioso e requintado queijo cheddar.',
    category: 'outras',
    price: 64.99,
    ingredients: 'mussarela, catupiry, provolone, gorgonzola e cheddar fundido',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '51',
    name: '51 - Nordestina 1',
    description: 'Legítima carne de sol desfiada e cebola sobre queijo coalho assado na brasa.',
    category: 'outras',
    price: 63.00,
    ingredients: 'carne de sol desfiada, queijo coalho e cebola frita',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '52',
    name: '52 - Nordestina 2',
    description: 'Mais sabor nordestino com excelente tempero de carne de sol e catupiry suave.',
    category: 'outras',
    price: 63.00,
    ingredients: 'carne de sol acebolada de alta qualidade com catupiry cremosa',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '53',
    name: '53 - Nordestina à Moda',
    description: 'A rainha das pizzas da casa - carne de sol farta, queijo coalho, catupiry e bacon crocante.',
    category: 'outras',
    price: 75.00,
    ingredients: 'carne de sol desfiada ao molho zizi, bacon crocante, palmito, cebola e catupiry',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '54',
    name: '54 - Palmito 1',
    description: 'Corações de palmito fatiados grossos dispostos sobre mussarela derretida.',
    category: 'outras',
    price: 59.99,
    ingredients: 'palmito fresco fatiado e queijo mussarela',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '55',
    name: '55 - Palmito 2',
    description: 'Espetacular combinação de palmito pupunha selecionado regada ao requeijão catupiry.',
    category: 'outras',
    price: 59.99,
    ingredients: 'palmito especial coberto com catupiry cremoso',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '56',
    name: '56 - Pepperoni 1',
    description: 'Massa fina coberta de rodelas de pepperoni italiano condimentado e mussarela.',
    category: 'outras',
    price: 59.99,
    ingredients: 'pepperoni italiano importado, queijo mussarela e orégano',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '57',
    name: '57 - Pepperoni 2',
    description: 'Rodelas apimentadas de pepperoni cozido unindo-se com o genuíno catupiry.',
    category: 'outras',
    price: 59.99,
    ingredients: 'pepperoni condimentado com cobertura cremosa de catupiry',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '58',
    name: '58 - Portuguesa 1',
    description: 'O sabor familiar que amamos: presunto fresco, cebola doce, ovos picadinhos e queijo.',
    category: 'outras',
    price: 49.99,
    ingredients: 'presunto, ovos, cebola, queijo e azeitonas pretas',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '59',
    name: '59 - Portuguesa 2',
    description: 'Versão especial da Portuguesa Mãe Zizi, acrescida de ervilhas doces e bacon sequinho.',
    category: 'outras',
    price: 59.99,
    ingredients: 'presunto cozido, cebola, ovos, ervilha, bacon e mussarela',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '60',
    name: '60 - Romana',
    description: 'Muito queijo mussarela decorado com delicioso filé de aliche (anchovas em óleo) e parmesão.',
    category: 'outras',
    price: 66.00,
    ingredients: 'anchovas importadas, rodelas de tomate, parmesão e queijo',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '61',
    name: '61 - Siciliana',
    description: 'Sabor sutil com rodelas finas de champignon grelhado e bacon crocante no ponto.',
    category: 'outras',
    price: 59.99,
    ingredients: 'bacon fatiado, champignon e mussarela',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '62',
    name: '62 - Toscana',
    description: 'Calabresa moída de primeira misturada a pedaços de mussarela tostada ao forno.',
    category: 'outras',
    price: 59.99,
    ingredients: 'calabresa moída, queijo mussarela e azeitona verde',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '63',
    name: '63 - Vegetariana',
    description: 'Brócolis ao alho, palmito fatiado, escarola cozida com tempero leve e mussarela.',
    category: 'outras',
    price: 59.99,
    ingredients: 'brócolis, palmito, cebola, ervilha e mussarela leve',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=500&auto=format&fit=crop&q=60'
  },

  // --- DOCES (68 a 82) ---
  {
    id: '68',
    name: '68 - Banana',
    description: 'Banana madura assada com cobertura fina de creme doce e queijo.',
    category: 'outras',
    price: 49.99,
    ingredients: 'banana fatiada, leite condensado e mussarela',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '69',
    name: '69 - Banana c/ Canela',
    description: 'A clássica sobremesa doce, banana caramelizada com canela e muito perfume.',
    category: 'outras',
    price: 49.99,
    ingredients: 'banana fatiada, açúcar mascavo, canela em pó e mussarela',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '70',
    name: '70 - Banana c/ Chocolate',
    description: 'Bananas nobres fatiadas cobertas com creme de chocolate ao leite.',
    category: 'outras',
    price: 49.99,
    ingredients: 'banana fatiada, chocolate cremoso e granola fina',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '71',
    name: '71 - Bis',
    description: 'Pedaços crocantes de Bis chocolate sobre cama de chocolate cremoso.',
    category: 'outras',
    price: 59.99,
    ingredients: 'chocolate ao leite da casa com pedaços do chocolate Bis',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '72',
    name: '72 - Chocolate',
    description: 'Base de chocolate ao leite artesanal espessa e macia de dar água na boca.',
    category: 'outras',
    price: 49.99,
    ingredients: 'chocolate ao leite de excelente qualidade, granulado e calda',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '73',
    name: '73 - Leite Ninho',
    description: 'Deliciosa mistura cremosa decorada com leite condensado e leite em pó Ninho.',
    category: 'outras',
    price: 61.99,
    ingredients: 'creme de leite ninho especial com açúcar de confeiteiro',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '74',
    name: '74 - Leite Ninho c/ Nutella',
    description: 'Harmonização dos deuses: Leite Ninho cremoso decorado com riscos fartos de Nutella.',
    category: 'outras',
    price: 76.99,
    ingredients: 'creme de leite ninho e fios grossos da autêntica Nutella Ferrero',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '75',
    name: '75 - Morango',
    description: 'Morangos frescos fatiados sobre camada doce e calda fina.',
    category: 'outras',
    price: 59.99,
    ingredients: 'morango fresco higienizado, leite condensado e açúcar cristal',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '76',
    name: '76 - Morango c/ Chocolate',
    description: 'Perfeito combo de morangos vermelhos maduros e fartas colheradas de chocolate ao leite.',
    category: 'outras',
    price: 69.99,
    ingredients: 'morangos frescos cortados colocados sobre chocolate ao leite quentinho',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '77',
    name: '77 - Prestígio',
    description: 'Coco fresco ralado espalhado sobre chocolate ao leite cremoso tostado ao forno.',
    category: 'outras',
    price: 49.99,
    ingredients: 'chocolate ao leite, coco ralado e leite condensado',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '78',
    name: '78 - Romeu e Julieta',
    description: 'Combinação tipicamente brasileira de goiabada cremosa de marca e queijo mussarela.',
    category: 'outras',
    price: 49.99,
    ingredients: 'goiabada cremosa dourada e queijo mussarela',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '79',
    name: '79 - Chocolate c/ Paçoca',
    description: 'Creme de chocolate ao leite com generoso farelo de paçoca de amendoim.',
    category: 'outras',
    price: 59.99,
    ingredients: 'chocolate cremoso com paçoca rolha esfarelada artesanal',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '80',
    name: '80 - Doce de Leite',
    description: 'Doce de leite pastoso premium dourado liso assado na temperatura perfeita.',
    category: 'outras',
    price: 56.99,
    ingredients: 'doce de leite viçosa e mussarela leve',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '81',
    name: '81 - Chocolate Branco',
    description: 'Super suave chocolate rústico branco liso de alta qualidade.',
    category: 'outras',
    price: 56.99,
    ingredients: 'chocolate branco nestlé gratinado',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: '82',
    name: '82 - Sensação',
    description: 'Deliciosa sensação de chocolate ao leite mesclado com calda vermelha de morangos.',
    category: 'outras',
    price: 62.99,
    ingredients: 'chocolate ao leite, chocolate branco e morangos frescos picadinhos',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60'
  },

  // --- COMBO ESPECIAL DO OUTDOOR ---
  {
    id: 'c1',
    name: 'COMBO MÃE ZIZI (PROMO)',
    description: 'Qualquer Pizza salgada do menu + Uma Piza Broto sabor Doce de Nutella com Morango + Refrigerante Coca-Cola de 2 Litros.',
    category: 'outras',
    price: 99.99,
    ingredients: 'Pizza à Escolha, Broto Doce Nutella com Morango, Coca-Cola 2L',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60',
    popular: true
  }
];

export const EXTRA_CRUSTS = [
  { id: 'tradicional', name: 'Massa Tradicional', price: 0 },
  { id: 'recheada_catupiry', name: 'Borda Recheada de Catupiry', price: 15.00 },
  { id: 'recheada_cheddar', name: 'Borda Recheada de Cheddar', price: 15.00 },
  { id: 'borda_chocolate', name: 'Borda Recheada de Chocolate (Novidade)', price: 29.99 },
  { id: 'borda_nutella', name: 'Borda Recheada de Nutella (Novidade)', price: 39.99 },
  { id: 'borda_recheada_comum', name: 'Borda Recheada Comum', price: 8.00 }
];

export const EXTRA_TOPPINGS = [
  { name: 'Catupiry Extra', price: 6.00 },
  { name: 'Cheddar Extra', price: 6.00 },
  { name: 'Bacon Adicional', price: 7.00 },
  { name: 'Calabresa Adicional', price: 7.00 },
  { name: 'Mussarela Extra', price: 8.00 },
  { name: 'Ervilha Adicional', price: 3.00 },
  { name: 'Milho Verde Adicional', price: 3.00 }
];
